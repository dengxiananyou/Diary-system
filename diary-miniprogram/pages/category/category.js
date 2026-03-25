Page({
  data: { newCategory: '', categoryList: [] },
  onShow() {
    let cats = wx.getStorageSync('myCategories');
    if (!cats) { cats = ['日常碎碎念', '工作复盘']; wx.setStorageSync('myCategories', cats); }
    this.setData({ categoryList: cats });
  },
  onInput(e) { this.setData({ newCategory: e.detail.value }); },
  addCategory() {
    const t = this.data.newCategory.trim();
    if (!t) return wx.showToast({ title: '不能为空', icon: 'none' });
    let list = this.data.categoryList;
    if (list.includes(t)) return wx.showToast({ title: '已存在', icon: 'none' });
    list.push(t);
    wx.setStorageSync('myCategories', list);
    this.setData({ categoryList: list, newCategory: '' });
  },
  deleteCategory(e) {
    const t = e.currentTarget.dataset.tag;
    wx.showModal({
      title: '删除', content: `删除 #${t}?`, confirmColor: '#e74c3c',
      success: (res) => {
        if (res.confirm) {
          let list = this.data.categoryList.filter(x => x !== t);
          wx.setStorageSync('myCategories', list);
          this.setData({ categoryList: list });
        }
      }
    });
  }
});