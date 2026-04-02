let searchTimer = null; // 用于防抖的定时器

Page({
  data: {
    keyword: '',
    searchResults: [],
    hasSearched: false // 是否已经进行过搜索
  },

  // 1. 监听输入框内容变化
  onInput(e) {
    const keyword = e.detail.value.trim();
    this.setData({ keyword });

    // 如果把搜索框清空了，直接清空结果
    if (!keyword) {
      this.setData({ searchResults: [], hasSearched: false });
      return;
    }

    // 防抖逻辑：清除上一次的定时器，重新计时 500 毫秒
    if (searchTimer) clearTimeout(searchTimer);
    
    searchTimer = setTimeout(() => {
      this.performSearch(keyword);
    }, 500); // 停顿 0.5 秒后才执行查询
  },

  // 2. 真正去后端查询数据的函数
  performSearch(keyword) {
    const userId = wx.getStorageSync('userId');
    if (!userId) return;

    wx.showNavigationBarLoading();
    
    wx.request({
      url: `http://localhost:8080/api/diary/search?userId=${userId}&keyword=${keyword}`,
      method: 'GET',
      success: (res) => {
        if (res.data.code === 200) {
          // 适配你 WXML 里的 item.dateString
          let results = res.data.data.map(item => {
            item.dateString = item.diaryDate; 
            return item;
          });
          
          this.setData({
            searchResults: results,
            hasSearched: true
          });
        }
      },
      complete: () => {
        wx.hideNavigationBarLoading();
      }
    });
  },

  // 3. 点击 X 清空搜索框
  clearSearch() {
    this.setData({
      keyword: '',
      searchResults: [],
      hasSearched: false
    });
  },

  // 4. 点击取消返回上一页
  goBack() {
    wx.navigateBack();
  },

  // 5. 点击卡片跳转到详情
  goToDetail(e) {
    const diaryId = e.currentTarget.dataset.id;
    wx.navigateTo({
      url: `/pages/detail/detail?id=${diaryId}`
    });
  }
})