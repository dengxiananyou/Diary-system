Page({
  data: { username: '', password: '' },

  inputUsername(e) { this.setData({ username: e.detail.value }) },
  inputPassword(e) { this.setData({ password: e.detail.value }) },

  handleLogin() {
    const { username, password } = this.data;
    if (!username || !password) {
      return wx.showToast({ title: '请输入账号和密码', icon: 'none' });
    }

    wx.request({
      url: 'http://localhost:8080/api/user/login', 
      method: 'POST',
      data: { username, password },
      success: (res) => {
        if (res.data.code === 200) {
          wx.showToast({ title: '登录成功' });
          wx.setStorageSync('userId', res.data.data.id);
          wx.setStorageSync('userInfo', res.data.data);
          
          setTimeout(() => {
            // 登录成功后，跳转到你的日记列表 Tab
            wx.switchTab({ url: '/pages/list/list' });
          }, 1000);
        } else {
          wx.showToast({ title: res.data.msg || '登录失败', icon: 'none' });
        }
      }
    })
  },
  goToRegister() {
    wx.navigateTo({ url: '/pages/register/register' });
  }
})