package com.tamdao.service.impl;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.node.ObjectNode;
import com.tamdao.config.VNPayConfig;
import com.tamdao.domain.PaymentOrderStatus;
import com.tamdao.dto.response.PaymentLinkResponse;
import com.tamdao.entity.Order;
import com.tamdao.entity.PaymentOrder;
import com.tamdao.entity.User;
import com.tamdao.exception.PaymentException;
import com.tamdao.repository.OrderRepository;
import com.tamdao.repository.PaymentOrderRepository;
import com.tamdao.service.PaymentService;
import com.tamdao.utils.AppConstants;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.net.URI;
import java.net.URLEncoder;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.nio.charset.StandardCharsets;
import java.text.SimpleDateFormat;
import java.util.*;

@Service
@RequiredArgsConstructor
@Transactional
public class PaymentServiceImpl implements PaymentService {

    private final PaymentOrderRepository paymentOrderRepository;
    private final OrderRepository orderRepository;
    private final VNPayConfig vnPayConfig;
    private final ObjectMapper objectMapper = new ObjectMapper();

    @Value("${momo.partner-code}")
    private String momoPartnerCode;

    @Value("${momo.access-key}")
    private String momoAccessKey;

    @Value("${momo.secret-key}")
    private String momoSecretKey;

    @Value("${momo.endpoint}")
    private String momoEndpoint;
    
    @Value("${momo.return-url}")
    private String momoReturnUrl;

    @Override
    public PaymentOrder createOrder(User user, Set<Order> orders) {
        Long amount = orders.stream().mapToLong(Order::getTotalSellingPrice).sum();

        PaymentOrder paymentOrder = new PaymentOrder();
        paymentOrder.setAmount(amount);
        paymentOrder.setUser(user);
        paymentOrder.setOrders(orders);

        return paymentOrderRepository.save(paymentOrder);
    }

    @Override
    public PaymentOrder getPaymentOrderById(Long orderId) throws Exception {
        return paymentOrderRepository.findById(orderId)
                .orElseThrow(() -> new PaymentException(AppConstants.ERROR_PAYMENT_ORDER_NOT_FOUND));
    }

    @Override
    public PaymentOrder getPaymentOrderByPaymentId(String orderId) throws Exception {
        PaymentOrder paymentOrder = paymentOrderRepository.findByPaymentLinkId(orderId);
        if (paymentOrder == null) {
            throw new PaymentException(AppConstants.ERROR_PAYMENT_LINK_NOT_FOUND);
        }
        return paymentOrder;
    }

    @Override
    public Boolean proceedPaymentOrder(PaymentOrder paymentOrder,
                                       String paymentId,
                                       String paymentLinkId) throws Exception {
        if (paymentOrder.getStatus().equals(PaymentOrderStatus.PENDING)) {
             Set<Order> orders = paymentOrder.getOrders();
             for (Order order : orders) {
                 order.setPaymentStatus(com.tamdao.domain.PaymentStatus.COMPLETED);
                 orderRepository.save(order);
             }
             paymentOrder.setStatus(PaymentOrderStatus.SUCCESS);
             paymentOrderRepository.save(paymentOrder);
             return true;
        }
        return false;
    }

    @Override
    public PaymentLinkResponse createPaymentLink(User user, Long amount, Long orderId, String paymentMethod) throws Exception {
        if (paymentMethod == null) {
            throw new PaymentException("Payment method is required");
        }
        switch (paymentMethod.toUpperCase()) {
            case "VNPAY":
                PaymentLinkResponse vnpRes = createVnPayLink(amount, orderId);
                PaymentOrder vnpOrder = getPaymentOrderById(orderId);
                vnpOrder.setPaymentLinkId(vnpRes.getPaymentLinkId());
                paymentOrderRepository.save(vnpOrder);
                return vnpRes;
            case "MOMO":
                PaymentLinkResponse momoRes = createMomoLink(amount, orderId);
                PaymentOrder momoOrder = getPaymentOrderById(orderId);
                momoOrder.setPaymentLinkId(momoRes.getPaymentLinkId());
                paymentOrderRepository.save(momoOrder);
                return momoRes;
            case "VIETQR":
                return createVietQRLink(amount, orderId);
            case "COD":
                // For COD, no payment link is needed - order is paid on delivery
                PaymentOrder codOrder = getPaymentOrderById(orderId);
                codOrder.setPaymentLinkId("COD_" + orderId);
                codOrder.setPaymentMethod(com.tamdao.domain.PaymentMethod.COD);
                paymentOrderRepository.save(codOrder);
                // Return empty payment URL - frontend will redirect to order confirmation
                return new PaymentLinkResponse("", "COD_" + orderId);
            default:
                throw new PaymentException("Invalid payment method: " + paymentMethod);
        }
    }

    private PaymentLinkResponse createVnPayLink(Long amount, Long orderId) throws Exception {
        String vnp_Version = "2.1.0";
        String vnp_Command = "pay";
        String vnp_TxnRef = VNPayConfig.getRandomNumber(8);
        String vnp_IpAddr = "127.0.0.1";
        String vnp_TmnCode = vnPayConfig.getVnp_TmnCode();

        // Assumption: input amount is in base currency. VNPay expects amount * 100.
        
        Map<String, String> vnp_Params = new HashMap<>();
        vnp_Params.put("vnp_Version", vnp_Version);
        vnp_Params.put("vnp_Command", vnp_Command);
        vnp_Params.put("vnp_TmnCode", vnp_TmnCode);
        vnp_Params.put("vnp_Amount", String.valueOf(amount * 100)); 
        vnp_Params.put("vnp_CurrCode", "VND");
        vnp_Params.put("vnp_TxnRef", vnp_TxnRef);
        vnp_Params.put("vnp_OrderInfo", "Pay order: " + orderId);
        vnp_Params.put("vnp_OrderType", "other");
        vnp_Params.put("vnp_Locale", "vn");
        vnp_Params.put("vnp_ReturnUrl", vnPayConfig.getVnp_ReturnUrl());
        vnp_Params.put("vnp_IpAddr", vnp_IpAddr);

        Calendar cld = Calendar.getInstance(TimeZone.getTimeZone("Etc/GMT+7"));
        SimpleDateFormat formatter = new SimpleDateFormat("yyyyMMddHHmmss");
        String vnp_CreateDate = formatter.format(cld.getTime());
        vnp_Params.put("vnp_CreateDate", vnp_CreateDate);

        cld.add(Calendar.MINUTE, 15);
        String vnp_ExpireDate = formatter.format(cld.getTime());
        vnp_Params.put("vnp_ExpireDate", vnp_ExpireDate);

        List<String> fieldNames = new ArrayList<>(vnp_Params.keySet());
        Collections.sort(fieldNames);
        StringBuilder hashData = new StringBuilder();
        StringBuilder query = new StringBuilder();
        Iterator<String> itr = fieldNames.iterator();
        while (itr.hasNext()) {
            String fieldName = itr.next();
            String fieldValue = vnp_Params.get(fieldName);
            if ((fieldValue != null) && (fieldValue.length() > 0)) {
                //Build hash data
                hashData.append(fieldName);
                hashData.append('=');
                hashData.append(URLEncoder.encode(fieldValue, StandardCharsets.US_ASCII.toString()));
                //Build query
                query.append(URLEncoder.encode(fieldName, StandardCharsets.US_ASCII.toString()));
                query.append('=');
                query.append(URLEncoder.encode(fieldValue, StandardCharsets.US_ASCII.toString()));
                if (itr.hasNext()) {
                    query.append('&');
                    hashData.append('&');
                }
            }
        }
        String queryUrl = query.toString();
        String vnp_SecureHash = VNPayConfig.hmacSHA512(vnPayConfig.getVnp_HashSecret(), hashData.toString());
        String paymentUrl = vnPayConfig.getVnp_PayUrl() + "?" + queryUrl + "&vnp_SecureHash=" + vnp_SecureHash;

        return new PaymentLinkResponse(paymentUrl, vnp_TxnRef);
    }
    
    private PaymentLinkResponse createMomoLink(Long amount, Long orderId) throws Exception {
        String requestId = String.valueOf(System.currentTimeMillis());
        String orderInfo = "Pay for order " + orderId;
        String notifyUrl = momoReturnUrl; 
        
        String rawSignature = "accessKey=" + momoAccessKey
                + "&amount=" + amount
                + "&extraData="
                + "&ipnUrl=" + notifyUrl
                + "&orderId=" + orderId
                + "&orderInfo=" + orderInfo
                + "&partnerCode=" + momoPartnerCode
                + "&redirectUrl=" + momoReturnUrl
                + "&requestId=" + requestId
                + "&requestType=captureWallet";
                
        javax.crypto.Mac sha256_HMAC = javax.crypto.Mac.getInstance("HmacSHA256");
        javax.crypto.spec.SecretKeySpec secret_key = new javax.crypto.spec.SecretKeySpec(momoSecretKey.getBytes(StandardCharsets.UTF_8), "HmacSHA256");
        sha256_HMAC.init(secret_key);
        String hexSignature = HexString(sha256_HMAC.doFinal(rawSignature.getBytes(StandardCharsets.UTF_8)));

        ObjectNode json = objectMapper.createObjectNode();
        json.put("partnerCode", momoPartnerCode);
        json.put("partnerName", "TamDao Store");
        json.put("storeId", "TamDaoStore");
        json.put("requestId", requestId);
        json.put("amount", amount);
        json.put("orderId", String.valueOf(orderId));
        json.put("orderInfo", orderInfo);
        json.put("redirectUrl", momoReturnUrl);
        json.put("ipnUrl", notifyUrl);
        json.put("lang", "vi");
        json.put("extraData", "");
        json.put("requestType", "captureWallet");
        json.put("signature", hexSignature);

        HttpClient client = HttpClient.newHttpClient();
        HttpRequest request = HttpRequest.newBuilder()
                .uri(URI.create(momoEndpoint))
                .header("Content-Type", "application/json")
                .POST(HttpRequest.BodyPublishers.ofString(json.toString()))
                .build();

        HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
        // Simple check to see if response is JSON, or handle error
        if (response.statusCode() >= 400) {
             throw new PaymentException("Momo Error Status: " + response.statusCode() + " Body: " + response.body());
        }
        
        ObjectNode resJson = objectMapper.readValue(response.body(), ObjectNode.class);
        
        if (resJson.has("payUrl")) {
             return new PaymentLinkResponse(resJson.get("payUrl").asText(), requestId);
        } else {
            throw new PaymentException("Momo Error: " + response.body());
        }
    }
    
    private PaymentLinkResponse createVietQRLink(Long amount, Long orderId) {
        String bankId = "MB"; 
        String accountNo = "0000000000"; 
        String template = "compact";
        
        String url = String.format("https://img.vietqr.io/image/%s-%s-%s.png?amount=%d&addInfo=%s", 
                bankId, accountNo, template, amount, "Order " + orderId);
                
        return new PaymentLinkResponse(url, "VIETQR_" + orderId);
    }
    
    private String HexString(byte[] bytes) {
        StringBuilder sb = new StringBuilder(bytes.length * 2);
        for (byte b : bytes) {
            sb.append(String.format("%02x", b));
        }
        return sb.toString();
    }
}
