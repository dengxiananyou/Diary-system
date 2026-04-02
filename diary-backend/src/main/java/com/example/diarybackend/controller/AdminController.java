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

    @GetMapping("/dashboard")
    public String dashboard(Model model) {
        // 1. 获取用户总数
        int userCount = userMapper.countAll();

        // 2. 获取日记总数
        int diaryCount = diaryMapper.findAll().size();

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
        // 🌟 关键修改：换成带昵称的连表查询方法
        model.addAttribute("diaries", diaryMapper.findAllWithNickname());
        return "admin/diaries";
    }

    @GetMapping("/delete/{id}")
    public String deleteDiary(@PathVariable Long id) {
        diaryMapper.deleteById(id);
        return "redirect:/admin/diaries";
    }

    @GetMapping("/user-diaries")
    public String userDiariesList(@RequestParam Long userId, Model model) {
        // 🌟 关键修改：查看单人日记时，也换成带昵称的连表查询方法
        model.addAttribute("diaries", diaryMapper.findByUserIdWithNickname(userId));
        return "admin/diaries";
    }
}