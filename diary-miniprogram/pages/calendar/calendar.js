// pages/calendar/calendar.js
Page({
  data: {
    currentYear: 2026,
    currentMonth: 1,
    today: '',
    selectedDate: '',
    emptyDays: [], // 当月第一天前面的空格数
    calendarDays: [], // 当月的每一天数据
    allDiaries: [], // 所有的日记
    diariesForSelectedDate: [] // 当前选中日期对应的日记
  },

  onShow() {
    // 1. 获取今天的日期并格式化
    const date = new Date();
    const year = date.getFullYear();
    const month = date.getMonth() + 1;
    const todayStr = this.formatDate(year, month, date.getDate());

    this.setData({
      currentYear: year,
      currentMonth: month,
      today: todayStr,
      selectedDate: todayStr // 默认选中今天
    });

    // 2. 从后端数据库拉取所有的日记
    this.fetchAllDiaries();
  },

  // --- 新增：从后端拉取数据的函数 ---
  fetchAllDiaries() {
    const userId = wx.getStorageSync('userId');
    if (!userId) return;

    wx.showNavigationBarLoading();

    wx.request({
      url: `http://localhost:8080/api/diary/list?userId=${userId}`,
      method: 'GET',
      success: (res) => {
        if (res.data.code === 200) {
          // 适配字段：把后端的 diaryDate 赋值给 dateString，这样你后面的算法就不用改了
          const diaries = res.data.data.map(item => {
            item.dateString = item.diaryDate;
            return item;
          });

          this.setData({ allDiaries: diaries });

          // 3. 数据拉取成功后，再生成日历并过滤当天的日记
          this.generateCalendar(this.data.currentYear, this.data.currentMonth);
          this.filterDiariesByDate(this.data.selectedDate);
        }
      },
      complete: () => {
        wx.hideNavigationBarLoading();
      }
    });
  },

  // 核心算法：生成日历网格
  generateCalendar(year, month) {
    // 获取当月第一天是星期几 (0是周日, 1是周一...)
    const firstDayOfWeek = new Date(year, month - 1, 1).getDay();
    // 获取当月总共有多少天
    const daysInMonth = new Date(year, month, 0).getDate();

    // 提取所有写过日记的日期（用于快速比对打卡点）
    const diaryDates = this.data.allDiaries.map(diary => diary.dateString);

    let daysArray = [];
    for (let i = 1; i <= daysInMonth; i++) {
      const fullDateStr = this.formatDate(year, month, i);
      daysArray.push({
        day: i,
        fullDate: fullDateStr,
        hasDiary: diaryDates.includes(fullDateStr) // 判断这一天是否写了日记
      });
    }

    this.setData({
      emptyDays: new Array(firstDayOfWeek).fill(''), // 填充前面的空格
      calendarDays: daysArray
    });
  },

  // 切换到上个月
  prevMonth() {
    let { currentYear, currentMonth } = this.data;
    if (currentMonth === 1) {
      currentYear -= 1;
      currentMonth = 12;
    } else {
      currentMonth -= 1;
    }
    this.setData({ currentYear, currentMonth });
    this.generateCalendar(currentYear, currentMonth);
  },

  // 切换到下个月
  nextMonth() {
    let { currentYear, currentMonth } = this.data;
    if (currentMonth === 12) {
      currentYear += 1;
      currentMonth = 1;
    } else {
      currentMonth += 1;
    }
    this.setData({ currentYear, currentMonth });
    this.generateCalendar(currentYear, currentMonth);
  },

  // 点击日历上的某一天
  selectDate(e) {
    const clickedDate = e.currentTarget.dataset.date;
    this.setData({ selectedDate: clickedDate });
    // 刷新下方列表
    this.filterDiariesByDate(clickedDate);
  },

  // 筛选出特定日期的日记
  filterDiariesByDate(dateStr) {
    const filtered = this.data.allDiaries.filter(diary => diary.dateString === dateStr);
    this.setData({ diariesForSelectedDate: filtered });
  },

  // 点击卡片去详情页
  goToDetail(e) {
    const diaryId = e.currentTarget.dataset.id;
    wx.navigateTo({
      url: `/pages/detail/detail?id=${diaryId}`
    });
  },

  // 辅助函数：将数字补齐为 YYYY-MM-DD 格式
  formatDate(year, month, day) {
    const m = month < 10 ? '0' + month : month;
    const d = day < 10 ? '0' + day : day;
    return `${year}-${m}-${d}`;
  }
});