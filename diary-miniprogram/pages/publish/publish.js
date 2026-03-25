Page({
  data: {
    title: '', content: '',
    diaryDate: '', 
    moodList: ['平静', '开心', '激动', '郁闷', '疲惫'],
    moodIndex: 0,
    weatherList: ['晴', '多云', '阴', '雨', '雪'],
    weatherIndex: 0,
    tagLibrary: ['工作', '生活', '恋爱', '美食', '运动', '感悟'],
    selectedTags: {} 
  },

  onLoad() {
    const now = new Date();
    this.setData({
      diaryDate: `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`
    });
  },

  // 输入绑定
  inputTitle(e) { this.setData({ title: e.detail.value }) },
  inputContent(e) { this.setData({ content: e.detail.value }) },
  bindDateChange(e) { this.setData({ diaryDate: e.detail.value }) },
  bindMoodChange(e) { this.setData({ moodIndex: e.detail.value }) },
  bindWeatherChange(e) { this.setData({ weatherIndex: e.detail.value }) },
  toggleTag(e) {
    const tag = e.currentTarget.dataset.tag;
    const key = `selectedTags.${tag}`;
    this.setData({ [key]: !this.data.selectedTags[tag] });
  },

  // 核心保存函数
  submitDiary() {
    console.log("按钮被点击了！正在尝试发送数据..."); // 调试用

    const userId = wx.getStorageSync('userId');
    if (!userId) {
      wx.showToast({ title: '用户未登录', icon: 'none' });
      return;
    }

    const { title, content, diaryDate, moodList, moodIndex, weatherList, weatherIndex, selectedTags } = this.data;

    if (!content) {
      wx.showToast({ title: '内容不能为空', icon: 'none' });
      return;
    }

    const tags = Object.keys(selectedTags).filter(k => selectedTags[k]).join(',');

    wx.request({
      url: 'http://localhost:8080/api/diary/publish',
      method: 'POST',
      data: {
        userId: userId,
        title: title,
        content: content,
        diaryDate: diaryDate,
        mood: moodList[moodIndex],
        weather: weatherList[weatherIndex],
        tags: tags
      },
      success: (res) => {
        console.log("后端返回结果：", res.data);
        if (res.data.code === 200) {
          wx.showToast({ title: '保存成功', icon: 'success' });
          setTimeout(() => {
            wx.navigateBack(); // 保存成功自动返回列表
          }, 1500);
        } else {
          wx.showToast({ title: res.data.msg || '保存失败', icon: 'none' });
        }
      },
      fail: (err) => {
        console.error("请求发送失败：", err);
        wx.showToast({ title: '网络请求失败', icon: 'none' });
      }
    });
  }
})