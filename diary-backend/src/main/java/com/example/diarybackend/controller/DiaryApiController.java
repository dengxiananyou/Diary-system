package com.example.diarybackend.controller;
import com.example.diarybackend.entity.Diary;
import com.example.diarybackend.mapper.DiaryMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/diary")
public class DiaryApiController {

    @Autowired
    private DiaryMapper diaryMapper;

    @PostMapping("/publish")
    public Map<String, Object> publish(@RequestBody Diary diary) {
        Map<String, Object> res = new HashMap<>();
        if (diary.getUserId() == null) {
            res.put("code", 401); res.put("msg", "未登录，缺少用户ID"); return res;
        }
        diaryMapper.insert(diary);
        res.put("code", 200); res.put("msg", "发布成功");
        return res;
    }

    @GetMapping("/list")
    public Map<String, Object> getList(@RequestParam Long userId) {
        Map<String, Object> res = new HashMap<>();
        List<Diary> list = diaryMapper.findByUserId(userId);
        res.put("code", 200); res.put("data", list);
        return res;
    }

    @GetMapping("/detail")
    public Map<String, Object> getDetail(@RequestParam Long id) {
        Map<String, Object> res = new HashMap<>();
        Diary diary = diaryMapper.findById(id);
        res.put("code", 200); res.put("data", diary);
        return res;
    }

    @GetMapping("/stats")
    public Map<String, Object> getStats(@RequestParam Long userId) {
        Map<String, Object> res = new HashMap<>();
        int count = diaryMapper.countByUserId(userId);
        res.put("code", 200);
        res.put("diaryCount", count);
        return res;
    }
    // 在 DiaryApiController 类中补充这个方法
    @PostMapping("/delete")
    public Map<String, Object> delete(@RequestParam Long id) {
        Map<String, Object> res = new HashMap<>();
        diaryMapper.deleteById(id);
        res.put("code", 200);
        res.put("msg", "删除成功");
        return res;
    }
    @GetMapping("/search")
    public Map<String, Object> searchDiary(Long userId, String keyword) {
        Map<String, Object> res = new HashMap<>();

        // 调用我们刚刚写好的 Mapper 方法
        List<Diary> diaries = diaryMapper.searchDiaries(userId, keyword);

        res.put("code", 200);
        res.put("msg", "查询成功");
        res.put("data", diaries);
        return res;
    }
}