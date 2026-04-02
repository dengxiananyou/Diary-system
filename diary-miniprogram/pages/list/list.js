Page({
  data: {
    diaryList: []
  },

  /**
   * 生命周期函数--监听页面显示
   * 每次切换到列表页（包括从其他页面返回）都会触发
   */
  onShow() {
    // 1. 获取当前登录的 userId
    const userId = wx.getStorageSync('userId');
    
    // 2. 如果未登录，拦截并跳转到登录页
    if (!userId) {
      wx.reLaunch({ url: '/pages/login/login' });
      return; // 终止后续代码执行
    }

    // 3. 已登录，去后端拉取该用户的日记数据
    this.fetchUserDiaries(userId);
  },

  /**
   * 从后端获取日记列表
   */
  fetchUserDiaries(userId) {
    // 显示加载动画
    wx.showNavigationBarLoading();

    wx.request({
      url: `http://localhost:8080/api/diary/list?userId=${userId}`,
      method: 'GET',
      success: (res) => {
        if (res.data.code === 200) {
          this.setData({
            diaryList: res.data.data
          });
        } else {
          wx.showToast({ title: '获取日记失败', icon: 'none' });
        }
      },
      fail: () => {
        wx.showToast({ title: '网络请求失败，请检查后端', icon: 'none' });
      },
      complete: () => {
        // 隐藏加载动画
        wx.hideNavigationBarLoading();
        // 如果是下拉刷新触发的，也要停止下拉刷新动画
        wx.stopPullDownRefresh();
      }
    });
  },

  /**
   * 下拉刷新事件
   */
  onPullDownRefresh() {
    const userId = wx.getStorageSync('userId');
    if (userId) {
      this.fetchUserDiaries(userId);
    } else {
      wx.stopPullDownRefresh();
    }
  },

  /**
   * 点击日记卡片跳转到详情页
   */
  goToDetail(e) {
    // 从 wxml 中绑定的 data-id 获取日记的 id
    const diaryId = e.currentTarget.dataset.id;
    wx.navigateTo({
      url: `/pages/detail/detail?id=${diaryId}`
    });
  },

  /**
   * 空状态下的“写日记”按钮跳转
   */
  goToPublish() {
    wx.navigateTo({
      url: '/pages/publish/publish'
    });
  },

  // --- 🌟 新增：跳转逻辑 ---
  
  /**
   * 跳转到搜索页
   */
  goToSearch() {
    wx.navigateTo({
      url: '/pages/search/search'
    });
  },

  /**
   * 跳转到日历页
   */
  goToCalendar() {
    wx.navigateTo({
      url: '/pages/calendar/calendar'
    });
  }
})