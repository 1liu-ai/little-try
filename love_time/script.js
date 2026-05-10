// 数据存储键名
const STORAGE_KEY = 'love_time_data';

// DOM元素
const name1Input = document.getElementById('name1');
const name2Input = document.getElementById('name2');
const startDateInput = document.getElementById('startDate');
const resultSection = document.getElementById('resultSection');
const anniversarySection = document.getElementById('anniversarySection');
const editBtn = document.getElementById('editBtn');

// 时间显示元素
const daysEl = document.getElementById('days');
const hoursEl = document.getElementById('hours');
const minutesEl = document.getElementById('minutes');
const secondsEl = document.getElementById('seconds');
const loveQuoteEl = document.getElementById('loveQuote');

// 纪念日倒计时元素
const anniversaryYearEl = document.getElementById('anniversaryYear');
const countdownDaysEl = document.getElementById('countdownDays');
const countdownHoursEl = document.getElementById('countdownHours');
const countdownMinutesEl = document.getElementById('countdownMinutes');
const countdownSecondsEl = document.getElementById('countdownSeconds');
const anniversaryDateEl = document.getElementById('anniversaryDate');

let timer = null;
let countdownTimer = null;

// 初始化页面
function init() {
    const savedData = loadData();
    if (savedData) {
        name1Input.value = savedData.name1;
        name2Input.value = savedData.name2;
        startDateInput.value = savedData.startDate;
        showResult();
    }
}

// 加载本地存储数据
function loadData() {
    try {
        const data = localStorage.getItem(STORAGE_KEY);
        return data ? JSON.parse(data) : null;
    } catch (e) {
        console.error('加载数据失败:', e);
        return null;
    }
}

// 保存数据到本地存储
function saveData() {
    const name1 = name1Input.value.trim();
    const name2 = name2Input.value.trim();
    const startDate = startDateInput.value;

    if (!name1 || !name2) {
        alert('请输入两个人的名字哦~');
        return;
    }

    if (!startDate) {
        alert('请选择恋爱开始日期哦~');
        return;
    }

    const data = { name1, name2, startDate };
    
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
        showResult();
    } catch (e) {
        console.error('保存数据失败:', e);
        alert('保存失败，请重试');
    }
}

// 显示结果
function showResult() {
    const savedData = loadData();
    if (!savedData) return;

    // 隐藏输入区域，显示结果
    document.querySelector('.input-section').style.display = 'none';
    document.querySelector('.date-section').style.display = 'none';
    document.querySelector('.save-btn').style.display = 'none';
    
    resultSection.style.display = 'block';
    anniversarySection.style.display = 'block';
    editBtn.style.display = 'block';

    // 更新恋爱时间
    updateLoveTime();
    
    // 更新纪念日倒计时
    updateAnniversaryCountdown();

    // 设置定时器每秒更新
    if (timer) clearInterval(timer);
    timer = setInterval(updateLoveTime, 1000);

    if (countdownTimer) clearInterval(countdownTimer);
    countdownTimer = setInterval(updateAnniversaryCountdown, 1000);
}

// 更新恋爱时间显示
function updateLoveTime() {
    const savedData = loadData();
    if (!savedData) return;

    const startDate = new Date(savedData.startDate);
    const now = new Date();

    // 计算时间差
    const diff = now - startDate;
    
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    // 更新显示
    daysEl.textContent = formatNumber(days);
    hoursEl.textContent = formatNumber(hours);
    minutesEl.textContent = formatNumber(minutes);
    secondsEl.textContent = formatNumber(seconds);

    // 更新文案
    const names = `${savedData.name1} & ${savedData.name2}`;
    loveQuoteEl.innerHTML = `💕 ${names} 已经在一起 <span style="color: #ff66b3; font-size: 24px;">${days}</span> 天啦 💕`;
}

// 更新纪念日倒计时
function updateAnniversaryCountdown() {
    const savedData = loadData();
    if (!savedData) return;

    const startDate = new Date(savedData.startDate);
    const now = new Date();

    // 计算当前年份和周年数
    const currentYear = now.getFullYear();
    const startYear = startDate.getFullYear();
    const startMonth = startDate.getMonth();
    const startDay = startDate.getDate();

    // 计算下一个纪念日
    let nextAnniversaryYear = currentYear;
    let nextAnniversary = new Date(currentYear, startMonth, startDay);
    
    if (nextAnniversary <= now) {
        nextAnniversaryYear++;
        nextAnniversary = new Date(nextAnniversaryYear, startMonth, startDay);
    }

    // 计算周年数
    const anniversaryYear = nextAnniversaryYear - startYear;

    // 计算倒计时
    const diff = nextAnniversary - now;
    
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    // 更新显示
    anniversaryYearEl.textContent = anniversaryYear;
    countdownDaysEl.textContent = formatNumber(days);
    countdownHoursEl.textContent = formatNumber(hours);
    countdownMinutesEl.textContent = formatNumber(minutes);
    countdownSecondsEl.textContent = formatNumber(seconds);

    // 更新纪念日日期
    const dateStr = `${nextAnniversaryYear}年${String(startMonth + 1).padStart(2, '0')}月${String(startDay).padStart(2, '0')}日`;
    anniversaryDateEl.innerHTML = `💕 ${dateStr} 💕`;
}

// 格式化数字（补零）
function formatNumber(num) {
    return String(num).padStart(2, '0');
}

// 修改数据
function editData() {
    // 停止定时器
    if (timer) {
        clearInterval(timer);
        timer = null;
    }
    if (countdownTimer) {
        clearInterval(countdownTimer);
        countdownTimer = null;
    }

    // 显示输入区域，隐藏结果
    document.querySelector('.input-section').style.display = 'block';
    document.querySelector('.date-section').style.display = 'block';
    document.querySelector('.save-btn').style.display = 'block';
    
    resultSection.style.display = 'none';
    anniversarySection.style.display = 'none';
    editBtn.style.display = 'none';
}

// 页面加载时初始化
document.addEventListener('DOMContentLoaded', init);