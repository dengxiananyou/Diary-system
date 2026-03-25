Page({
  data: {
    diaryId: null,
    diary: {}
  },

  onLoad(options) {
    // 接收列表页传过来的 id
    if (options.id) {
      this.setData({ diaryId: options.id });
      this.fetchDiaryDetail(options.id);
    }
  },

  // 拉取日记详情
  fetchDiaryDetail(id) {
    wx.showLoading({ title: '加载中...' });
    wx.request({
      url: `http://localhost:8080/api/diary/detail?id=${id}`, // 调用之前后端写好的 detail 接口
      method: 'GET',
      success: (res) => {
        wx.hideLoading();
        if (res.data.code === 200) {
          this.setData({ diary: res.data.data });
        } else {
          wx.showToast({ title: '获取详情失败', icon: 'none' });
        }
      },
      fail: () => {
        wx.hideLoading();
        wx.showToast({ title: '网络请求失败', icon: 'none' });
      }
    });
  },

  // 删除日记
  handleDelete() {
    wx.showModal({
      title: '删除确认',
      content: '确定要删除这篇日记吗？删除后无法恢复。',
      confirmColor: '#ff4d4f',
      success: (res) => {
        if (res.confirm) {
          this.executeDelete();
        }
      }
    });
  },

  executeDelete() {
    wx.showLoading({ title: '删除中...' });
    wx.request({
      url: `http://localhost:8080/api/diary/delete?id=${this.data.diaryId}`,
      method: 'POST',
      success: (res) => {
        wx.hideLoading();
        if (res.data.code === 200) {
          wx.showToast({ title: '删除成功', icon: 'success' });
          // 删除成功后返回上一页（列表页）
          setTimeout(() => {
            wx.navigateBack();
          }, 1500);
        } else {
          wx.showToast({ title: '删除失败', icon: 'none' });
        }
      }
    });
  }
})