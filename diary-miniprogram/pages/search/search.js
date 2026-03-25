// pages/search/search.js
Page({
  data: {
    keyword: '',
    searchResults: [],
    hasSearched: false // 标记是否开始搜索了，用来控制“没找到”的提示显示
  },

  // 1. 监听输入框的文字变化 (实现实时搜索)
  onInput(e) {
    const kw = e.detail.value;
    this.setData({ keyword: kw });
    this.executeSearch(kw);
  },

  // 2. 点击右侧的 X 清空搜索框
  clearSearch() {
    this.setData({
      keyword: '',
      searchResults: [],
      hasSearched: false
    });
  },

  // 3. 执行搜索的核心算法
  executeSearch(keyword) {
    // 如果关键字为空，直接清空结果
    if (!keyword.trim()) {
      this.setData({ searchResults: [], hasSearched: false });
      return;
    }

    // 从本地缓存拿出所有日记
    const allDiaries = wx.getStorageSync('myDiaries') || [];
    
    // JS 数组的 filter 方法：保留符合条件的元素
    const results = allDiaries.filter(diary => {
      // 如果标题包含了关键字，或者正文包含了关键字，就把它挑出来
      return diary.title.includes(keyword) || diary.content.includes(keyword);
    });

    this.setData({
      searchResults: results,
      hasSearched: true
    });
  },

  // 点击结果卡片，跳转到详情页
  goToDetail(e) {
    const diaryId = e.currentTarget.dataset.id;
    wx.navigateTo({
      url: `/pages/detail/detail?id=${diaryId}`
    });
  },

  // 点击取消，返回上一页
  goBack() {
    wx.navigateBack();
  }
});