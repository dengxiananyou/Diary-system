Page({
  onLoad() {
    // 如果已经登录过，直接跳到首页
    if (wx.getStorageSync('userInfo')) {
      wx.switchTab({ url: '/pages/list/list' });
    }
  },
  login() {
    // 模拟授权登录
    const userInfo = { avatarUrl: '', nickname: '日记主人' };
    wx.setStorageSync('userInfo', userInfo);
    wx.showToast({ title: '登录成功', icon: 'success' });
    setTimeout(() => { wx.switchTab({ url: '/pages/list/list' }); }, 1000);
  }
});