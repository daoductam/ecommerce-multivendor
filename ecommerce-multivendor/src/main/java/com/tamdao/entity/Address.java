package com.tamdao.entity;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import lombok.*;

@Entity
@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@EqualsAndHashCode
public class Address {

    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    private Long id;

    private String name;

    // Tỉnh / Thành phố
    private String province;

    // Quận / Huyện
    private String district;

    // Phường / Xã
    private String ward;

    // Số nhà, tên đường, thôn, xóm...
    private String streetAddress;

//    private String zip;
//
//    private String pinCode;

    private String mobile;
}
