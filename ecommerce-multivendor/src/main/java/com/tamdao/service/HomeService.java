package com.tamdao.service;

import com.tamdao.entity.Home;
import com.tamdao.entity.HomeCategory;

import java.util.List;

public interface HomeService {
    Home createHomePageData(List<HomeCategory> allCategories);
}
