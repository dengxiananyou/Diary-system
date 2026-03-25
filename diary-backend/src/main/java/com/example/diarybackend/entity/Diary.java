package com.example.diarybackend.entity;
import java.util.Date;

public class Diary {
    private Long id;
    private Long userId;
    private String title;
    private String content;
    private String mood;
    private String weather;
    private String tags; // 新增：日记标签
    private String diaryDate; // 格式如 "2023-10-24"
    private Date createTime;

    // 额外字段：用于 AdminController 关联查询时接收用户的昵称
    private String nickname;

    // Getters 和 Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public Long getUserId() { return userId; }
    public void setUserId(Long userId) { this.userId = userId; }
    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }
    public String getContent() { return content; }
    public void setContent(String content) { this.content = content; }
    public String getMood() { return mood; }
    public void setMood(String mood) { this.mood = mood; }
    public String getWeather() { return weather; }
    public void setWeather(String weather) { this.weather = weather; }
    public String getTags() { return tags; }
    public void setTags(String tags) { this.tags = tags; }
    public String getDiaryDate() { return diaryDate; }
    public void setDiaryDate(String diaryDate) { this.diaryDate = diaryDate; }
    public Date getCreateTime() { return createTime; }
    public void setCreateTime(Date createTime) { this.createTime = createTime; }
    public String getNickname() { return nickname; }
    public void setNickname(String nickname) { this.nickname = nickname; }
}