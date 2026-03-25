package com.example.diarybackend.controller;

import com.example.diarybackend.mapper.DiaryMapper;
import com.example.diarybackend.mapper.UserMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;

@Controller
@RequestMapping("/admin")
public class AdminController {

    @Autowired private UserMapper userMapper;
    @Autowired private DiaryMapper diaryMapper;

    // 在 AdminController.java 中
    @GetMapping("/dashboard")
    public String dashboard(Model model) {
        // 1. 获取用户总数
        int userCount = userMapper.countAll();

        // 2. 获取日记总数 (或者使用 diaryMapper.findAll().size())
        int diaryCount = diaryMapper.findAll().size();

        // 关键：这里的 key 名 ("userCount", "diaryCount") 必须和 HTML 里的 ${...} 一样
        model.addAttribute("userCount", userCount);
        model.addAttribute("diaryCount", diaryCount);

        return "admin/dashboard";
    }
    @GetMapping("/users")
    public String userList(Model model) {
        model.addAttribute("users", userMapper.findAll());
        return "admin/users";
    }

    @GetMapping("/diaries")
    public String diaryList(Model model) {
        model.addAttribute("diaries", diaryMapper.findAll());
        return "admin/diaries";
    }

    @GetMapping("/delete/{id}")
    public String deleteDiary(@PathVariable Long id) {
        diaryMapper.deleteById(id);
        return "redirect:/admin/diaries";
    }
}