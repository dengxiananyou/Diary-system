Page({
  data: {
    userInfo: {},
    diaryCount: 0,
    runningDays: 1
  },

  onShow() {
    const userInfo = wx.getStorageSync('userInfo');
    const userId = wx.getStorageSync('userId');
    if (!userId) {
      wx.reLaunch({ url: '/pages/login/login' });
      return;
    }
    this.setData({ userInfo: userInfo });
    this.fetchUserStats(userId);
  },

  fetchUserStats(userId) {
    wx.request({
      url: `http://localhost:8080/api/diary/stats?userId=${userId}`,
      method: 'GET',
      success: (res) => {
        if (res.data.code === 200) {
          this.setData({ diaryCount: res.data.diaryCount });
        }
      }
    });
  },

  // --- 新增的跳转逻辑 ---

  // 跳转到统计页面
  goToStats() {
    wx.navigateTo({
      url: '/pages/statistics/statistics'
    });
  },

  // 跳转到标签管理页面
  goToCategory() {
    wx.navigateTo({
      url: '/pages/category/category'
    });
  },

  // 处理清空数据
  handleClearData() {
    wx.showModal({
      title: '危险操作',
      content: '这将清空您所有的日记记录，确定吗？',
      confirmColor: '#ff4d4f',
      success: (res) => {
        if (res.confirm) {
          const userId = wx.getStorageSync('userId');
          wx.request({
            url: `http://localhost:8080/api/diary/clear?userId=${userId}`,
            method: 'POST',
            success: (res) => {
              if (res.data.code === 200) {
                wx.showToast({ title: '已清空' });
                this.onShow(); // 刷新数据
              }
            }
          })
        }
      }
    })
  },

  // 原有的退出登录
  handleLogout() {
    wx.showModal({
      title: '提示',
      content: '确定退出吗？',
      success: (res) => {
        if (res.confirm) {
          wx.clearStorageSync();
          wx.reLaunch({ url: '/pages/login/login' });
        }
      }
    })
  }
})