Page({
  data: {
    userInfo: {},
    diaryCount: 0,
    runningDays: 1
  },

  onShow() {
    const userInfo = wx.getStorageSync('userInfo') || {};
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


  
  
  editNickname() {
    wx.showModal({
      title: '修改昵称',
      editable: true, 
      placeholderText: '请输入新昵称',
      success: (res) => {
        if (res.confirm && res.content) {
          const newName = res.content.trim();
          if (newName) {
            this.updateNameToBackend(newName);
          } else {
            wx.showToast({ title: '昵称不能为空', icon: 'none' });
          }
        }
      }
    });
  },

  // 发送给后端保存
  updateNameToBackend(newName) {
    const userId = wx.getStorageSync('userId');
    if (!userId) return;

    wx.showLoading({ title: '保存中...' });

    wx.request({
      url: `http://localhost:8080/api/user/updateNickname`, 
      method: 'POST',
      header: {
        'content-type': 'application/json' 
      },
      data: {
        
        userId: String(userId),    
        newNickname: newName        
        // 👆 
      },
      success: (res) => {
        wx.hideLoading();
        if (res.data.code === 200) {
          wx.showToast({ title: '修改成功', icon: 'success' });
          
          // 更新本地缓存，防止下次进来又变回老名字
          let currentUserInfo = wx.getStorageSync('userInfo') || {};
          currentUserInfo.nickname = newName;
          wx.setStorageSync('userInfo', currentUserInfo); 
          
          // 立即刷新页面上的名字显示
          this.setData({
            'userInfo.nickname': newName
          });
        } else {
          wx.showToast({ title: res.data.msg || '修改失败', icon: 'none' });
        }
      },
      fail: () => {
        wx.hideLoading();
        wx.showToast({ title: '网络请求失败', icon: 'none' });
      }
    });
  },

  // --- 原有的跳转逻辑保持不变 ---

  goToStats() {
    wx.navigateTo({
      url: '/pages/statistics/statistics'
    });
  },

  goToCategory() {
    wx.navigateTo({
      url: '/pages/category/category'
    });
  },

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