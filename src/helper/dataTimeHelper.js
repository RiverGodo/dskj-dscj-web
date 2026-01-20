// import moment from 'moment'
import dateFormat from './dateFormat'
export function dateTimeFormater(value) {
	if (dateFormat(value, 'YYYY-MM-DD') == 'Invalid date') {
		return '非法日期格式'
	}
	var date = new Date(value);
	if(date.getFullYear() > 2200){
		return '无'
	}
	return dateFormat(value, 'YYYY-MM-DD');
}
