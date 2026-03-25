Page({
  data: {
    diaryCount: 0
  },

  onLoad() {
    const userId = wx.getStorageSync('userId');
    if (userId) {
      this.fetchStats(userId);
    }
  },

  fetchStats(userId) {
    wx.request({
      url: `http://localhost:8080/api/diary/stats?userId=${userId}`,
      method: 'GET',
      success: (res) => {
        if (res.data.code === 200) {
          this.setData({
            diaryCount: res.data.diaryCount
          });
        }
      }
    });
  }
})