package com.tamdao.service;

import com.tamdao.entity.Order;
import com.tamdao.entity.Seller;
import com.tamdao.entity.Transaction;

import java.util.List;

public interface TransactionService {
    Transaction createTransaction(Order order);
    List<Transaction> getTransactionsBySellerId(Seller seller);
    List<Transaction> getAllTransactions();
}
