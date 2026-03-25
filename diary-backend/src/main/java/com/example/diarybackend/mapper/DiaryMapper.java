package com.example.diarybackend.mapper;

import com.example.diarybackend.entity.Diary;
import org.apache.ibatis.annotations.*;
import java.util.List;

@Mapper
public interface DiaryMapper {

    // 1. 基础查询（给 AdminController 统计总数用，防止报错）
    @Select("SELECT * FROM diary")
    List<Diary> findAll();

    // 2. 关联查询（给管理后台列表页用，带昵称）
    @Select("SELECT d.*, u.nickname FROM diary d LEFT JOIN user u ON d.user_id = u.id ORDER BY d.create_time DESC")
    List<Diary> findAllWithNickname();

    // 3. 用户隔离查询（给小程序列表页用，只查当前登录用户的数据）
    @Select("SELECT * FROM diary WHERE user_id = #{userId} ORDER BY create_time DESC")
    List<Diary> findByUserId(Long userId);

    // 4. 单条详情查询（给小程序详情页用）
    @Select("SELECT * FROM diary WHERE id = #{id}")
    Diary findById(Long id);

    // 5. 插入日记 (注意这里已经为你加上了 tags 字段)
    @Insert("INSERT INTO diary(title, content, mood, weather, diary_date, tags, user_id) " +
            "VALUES(#{title}, #{content}, #{mood}, #{weather}, #{diaryDate}, #{tags}, #{userId})")
    int insert(Diary diary);

    // 6. 删除日记
    @Delete("DELETE FROM diary WHERE id = #{id}")
    void deleteById(Long id);

    // 7. 统计某个用户的日记总数 (给小程序"我的"页面统计用)
    @Select("SELECT COUNT(*) FROM diary WHERE user_id = #{userId}")
    int countByUserId(Long userId);
}