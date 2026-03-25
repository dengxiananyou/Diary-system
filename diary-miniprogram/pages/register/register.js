Page({
  data: { username: '', password: '' },

  inputUsername(e) { this.setData({ username: e.detail.value }) },
  inputPassword(e) { this.setData({ password: e.detail.value }) },

  handleRegister() {
    const { username, password } = this.data;
    if (!username || !password) return wx.showToast({ title: '请输入完整', icon: 'none' });

    wx.request({
      url: 'http://localhost:8080/api/user/register',
      method: 'POST',
      data: { username, password },
      success: (res) => {
        if (res.data.code === 200) {
          wx.showToast({ title: '注册成功' });
          setTimeout(() => { wx.navigateBack(); }, 1500); 
        } else {
          wx.showToast({ title: res.data.msg || '注册失败', icon: 'none' });
        }
      }
    })
  }
})