package com.example.diarybackend.controller;

import com.example.diarybackend.entity.User;
import com.example.diarybackend.mapper.UserMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/user")
public class UserApiController {

    @Autowired
    private UserMapper userMapper;

    @PostMapping("/register")
    public Map<String, Object> register(@RequestBody User user) {
        Map<String, Object> res = new HashMap<>();
        if (user.getUsername() == null || user.getPassword() == null) {
            res.put("code", 400);
            res.put("msg", "账号密码不能为空");
            return res;
        }
        if (userMapper.findByUsername(user.getUsername()) != null) {
            res.put("code", 400);
            res.put("msg", "该账号已被注册");
            return res;
        }

        // 生成默认昵称和头像
        user.setNickname("日记主人" + (System.currentTimeMillis() % 1000));
        user.setAvatar("https://mmbiz.qpic.cn/mmbiz/icTdbqWNOwNRna42FI242Lcia07jQodd2FJGIYQfG0LAJGFxM4FbnQP6yfMxBgJ0F3YRqJCJ1aPAK2dQagdusBZg/0");

        userMapper.insert(user);
        res.put("code", 200);
        res.put("msg", "注册成功");
        return res;
    }

    @PostMapping("/login")
    public Map<String, Object> login(@RequestBody User user) {
        Map<String, Object> res = new HashMap<>();
        User loginUser = userMapper.login(user.getUsername(), user.getPassword());
        if (loginUser != null) {
            loginUser.setPassword(null); // 返回给前端时剔除密码
            res.put("code", 200);
            res.put("msg", "登录成功");
            res.put("data", loginUser);
        } else {
            res.put("code", 401);
            res.put("msg", "账号或密码错误");
        }
        return res;
    }

    // 合并后的 updateNickname 方法
    @PostMapping("/updateNickname")
    public Map<String, Object> updateNickname(@RequestBody Map<String, String> params) {
        Map<String, Object> res = new HashMap<>();

        // 从 JSON 中提取参数
        String userIdStr = params.get("userId");
        String newNickname = params.get("newNickname");

        // 简单的参数校验
        if (userIdStr == null || newNickname == null || newNickname.trim().isEmpty()) {
            res.put("code", 400);
            res.put("msg", "用户ID和新昵称不能为空");
            return res;
        }

        try {
            Long userId = Long.parseLong(userIdStr);
            // 调用 mapper 更新数据库，并获取受影响的行数
            int rows = userMapper.updateNickname(userId, newNickname);

            if (rows > 0) {
                res.put("code", 200);
                res.put("msg", "修改成功");
            } else {
                res.put("code", 500);
                res.put("msg", "修改失败，可能用户不存在");
            }
        } catch (NumberFormatException e) {
            res.put("code", 400);
            res.put("msg", "用户ID格式不正确");
        }

        return res;
    }
}