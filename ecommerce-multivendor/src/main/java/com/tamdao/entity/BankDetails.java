package com.tamdao.entity;

import jakarta.persistence.*;
import lombok.*;

import java.util.HashSet;
import java.util.Set;

@Data
public class BankDetails {

    private String accountNumber;
    private String accountHolderName;
    private String bankName;
//    private String bankBranch;
}
