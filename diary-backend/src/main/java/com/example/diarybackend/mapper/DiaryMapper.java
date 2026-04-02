package com.example.diarybackend.mapper;

import com.example.diarybackend.entity.Diary;
import org.apache.ibatis.annotations.*;
import java.util.List;

@Mapper
public interface DiaryMapper {

    // 1. 基础查询（给 AdminController 统计总数用）
    @Select("SELECT * FROM diary")
    List<Diary> findAll();

    // 2. 关联查询（给管理后台“全部日记”列表页用，带昵称）
    @Select("SELECT d.*, u.nickname FROM diary d LEFT JOIN user u ON d.user_id = u.id ORDER BY d.create_time DESC")
    List<Diary> findAllWithNickname();

    // 🌟 新增：关联查询（给管理后台查看“某个特定用户的日记”列表页用，带昵称）
    @Select("SELECT d.*, u.nickname " +
            "FROM diary d " +
            "LEFT JOIN user u ON d.user_id = u.id " +
            "WHERE d.user_id = #{userId} " +
            "ORDER BY d.create_time DESC")
    List<Diary> findByUserIdWithNickname(Long userId);

    // 3. 用户隔离查询（给小程序列表页用，只查当前登录用户的数据，不需要关联用户表查昵称）
    @Select("SELECT * FROM diary WHERE user_id = #{userId} ORDER BY create_time DESC")
    List<Diary> findByUserId(Long userId);

    // 4. 单条详情查询（给小程序详情页用）
    @Select("SELECT * FROM diary WHERE id = #{id}")
    Diary findById(Long id);

    // 5. 插入日记 (包含 tags 字段)
    @Insert("INSERT INTO diary(title, content, mood, weather, diary_date, tags, user_id) " +
            "VALUES(#{title}, #{content}, #{mood}, #{weather}, #{diaryDate}, #{tags}, #{userId})")
    int insert(Diary diary);

    // 6. 删除日记
    @Delete("DELETE FROM diary WHERE id = #{id}")
    void deleteById(Long id);

    // 7. 统计某个用户的日记总数 (给小程序"我的"页面统计用)
    @Select("SELECT COUNT(*) FROM diary WHERE user_id = #{userId}")
    int countByUserId(Long userId);

    // 8. 模糊查询（小程序搜索功能，使用 CONCAT 拼接 %）
    @Select("SELECT * FROM diary WHERE user_id = #{userId} " +
            "AND (title LIKE CONCAT('%', #{keyword}, '%') OR content LIKE CONCAT('%', #{keyword}, '%')) " +
            "ORDER BY id DESC")
    List<Diary> searchDiaries(@Param("userId") Long userId, @Param("keyword") String keyword);

}