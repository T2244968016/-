/**
 * 将时间戳转换为相对时间描述
 * @param {number} timestamp - 需要比较的时间戳（毫秒）
 * @returns {string|null} 格式化后的时间描述，超过3个月返回null
 */
export function formatRelativeTime(timestamp) {
    const now = Date.now();
    const diff = now - timestamp;
    
    // 处理未来时间或无效输入
    if (diff < 0 || isNaN(timestamp)) return null;

    // 定义时间单位常量（毫秒）
    const MINUTE = 60 * 1000;
    const HOUR = 60 * MINUTE;
    const DAY = 24 * HOUR;
    const MONTH = 30 * DAY; // 按30天计算
    const THREE_MONTHS = 3 * MONTH;

    // 时间差判断逻辑
    if (diff < MINUTE) {
        return "一分钟";
    } else if (diff < HOUR) {
        return `${Math.floor(diff / MINUTE)}分钟`;
    } else if (diff < DAY) {
        return `${Math.floor(diff / HOUR)}小时`;
    } else if (diff < MONTH) {
        return `${Math.floor(diff / DAY)}天`;
    } else if (diff < THREE_MONTHS) {
        return `${Math.floor(diff / MONTH)}月`;
    } else {
        return null;
    }
}

export function gotoHome(){
	uni.showModal({
		title:"提示",
		content:"页面有误，即将返回首页",
		showCancel:false,
		success(res) {
			if(res.confirm){
				uni.reLaunch({
					url:"pages/index/index"
				})
			}
		}
	})
}

// 使用示例
/* console.log(formatRelativeTime(Date.now() - 30 * 1000));    // "一分钟"
console.log(formatRelativeTime(Date.now() - 90 * 1000));    // "2分钟"
console.log(formatRelativeTime(Date.now() - 3600 * 1000));  // "1小时"
console.log(formatRelativeTime(Date.now() - 2 * DAY));      // "2天"
console.log(formatRelativeTime(Date.now() - 40 * DAY));     // "1月"
console.log(formatRelativeTime(Date.now() - 100 * DAY));    // null */