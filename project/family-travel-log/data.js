/**
 * 示例数据：家庭出行记录
 * 数据结构：
 *   trips   - 行程列表 { id, title, destination, startDate, endDate, note }
 *   records - 消费记录 { id, tripId, category, title, date, place, amount, note }
 */

window.TRAVEL_CATEGORIES = {
  hotel:     { label: '酒店', badge: '住', color: '#6c7ac9' },
  sight:     { label: '景点', badge: '游', color: '#3e9385' },
  mall:      { label: '商场', badge: '购', color: '#d98a4e' },
  food:      { label: '美食', badge: '食', color: '#d46a6a' },
  transport: { label: '交通', badge: '行', color: '#5b8fc7' },
  other:     { label: '其他', badge: '杂', color: '#9583b8' }
};

window.TRAVEL_SEED_DATA = {
  trips: [
    {
      id: 'trip-changzhou-1',
      title: '常州星河万丽',
      destination: '江苏 常州 武进区',
      startDate: '2025-10-07',
      endDate: '2025-10-08',
      note: '一家五口，泡酒店、逛西太湖'
    },
    {
      id: 'trip-zhangjiagang-1',
      title: '张家港万豪',
      destination: '江苏 苏州 张家港市',
      startDate: '2026-01-02',
      endDate: '2026-01-03',
      note: '泡酒店、逛山姆'
    },
    {
      id: 'trip-changshu-1',
      title: '常熟龙腾希尔顿',
      destination: '江苏 苏州 常熟市',
      startDate: '2026-01-17',
      endDate: '2026-01-18',
      note: '泡酒店，逛南通枫叶小镇奥特莱斯'
    },
    {
      id: 'trip-changzhou-2',
      title: '常州金坛万豪',
      destination: '江苏 常州 金坛区',
      startDate: '2026-02-21',
      endDate: '2026-02-22',
      note: '泡酒店、逛星耀城吾悦广场'
    },
    {
      id: 'trip-yancheng-1',
      title: '盐城万豪',
      destination: '江苏 盐城 亭湖区',
      startDate: '2026-04-04',
      endDate: '2026-04-05',
      note: '泡酒店、逛盐城市博物馆'
    },
    {
      id: 'trip-wuxi-1',
      title: '江阴黄嘉喜来登',
      destination: '江苏 无锡 江阴市',
      startDate: '2026-05-04',
      endDate: '2026-05-05',
      note: '泡酒店'
    },
    {
      id: 'trip-suzhou-1',
      title: '苏州科技城源宿',
      destination: '江苏 苏州 虎丘区',
      startDate: '2026-06-13',
      endDate: '2026-06-14',
      note: '泡酒店、逛开市客'
    },
    {
      id: 'trip-taizhou-1',
      title: '泰州万怡',
      destination: '江苏 泰州 高港区',
      startDate: '2026-07-25',
      endDate: '2026-07-26',
      note: '泡酒店、逛泰州天虹、万象城'
    },
    {
      id: 'trip-wuxi-2',
      title: '无锡水街万达美华',
      destination: '江苏 无锡 新吴区',
      startDate: '2026-08-15',
      endDate: '2026-08-16',
      note: '逛小黄鸭乐园'
    },
    {
      id: 'trip-changzhou-3',
      title: '常州嘉宏美爵',
      destination: '江苏 常州 新北区',
      startDate: '2026-10-04',
      endDate: '2026-10-05',
      note: '泡酒店、逛海洋馆'
    },
    {
      id: 'trip-suzhou-2',
      title: '苏州阳澄半岛乐园',
      destination: '江苏 苏州 相城区',
      startDate: '2026-11-07',
      endDate: '2026-11-08',
      note: '逛苏州阳澄半岛乐园、开市客'
    }
  ],
  records: [
    { id: 'r-changzhou-1-1', tripId: 'trip-changzhou-1', category: 'hotel',     title: '常州星河万丽',       date: '2025-10-07', place: '',        amount: 571.34, note: '湖景大床房升级到最高楼层、酒廊早晚餐' },
    { id: 'r-changzhou-1-2', tripId: 'trip-changzhou-1', category: 'hotel',     title: '常州星河万丽',       date: '2025-10-07', place: '',        amount: 617.47, note: '亲子房、酒廊早晚餐' },
    { id: 'r-changzhou-1-3', tripId: 'trip-changzhou-1', category: 'sight',     title: '江阴飞马水城',       date: '2025-10-07', place: '',        amount: 0, note: '免费景点' },
    { id: 'r-changzhou-1-4', tripId: 'trip-changzhou-1', category: 'transport', title: '自驾',         date: '2025-10-07', place: '',    amount: 60,  note: '电车' },
    { id: 'r-changzhou-1-5', tripId: 'trip-changzhou-1', category: 'food', title: '小吴越',         date: '2025-10-07', place: '',    amount: 240,  note: '美团四人套餐' },

    
    { id: 'r-zhangjiagang-1-1', tripId: 'trip-zhangjiagang-1', category: 'transport', title: '自驾',               date: '2026-01-02', place: '', amount: 120, note: '油费、过路费' },
    { id: 'r-zhangjiagang-1-2', tripId: 'trip-zhangjiagang-1', category: 'hotel',     title: '张家港万豪',   date: '2026-01-02', place: '', amount: 0, note: '积分兑换、升级套房、酒廊早晚餐' },
    { id: 'r-zhangjiagang-1-3', tripId: 'trip-zhangjiagang-1', category: 'mall',      title: '张家港山姆超市',       date: '2026-01-03', place: '',        amount: 377,  note: '' },
   

    { id: 'r-changshu-1-1', tripId: 'trip-changshu-1', category: 'transport', title: '自驾',         date: '2026-01-17', place: '',         amount: 180,  note: '油费、过路费' },
    { id: 'r-changshu-1-2', tripId: 'trip-changshu-1', category: 'hotel',     title: '常熟龙腾希尔顿',         date: '2026-01-17', place: '',        amount: 600.63, note: '酒廊早晚餐' },
    { id: 'r-changshu-1-3', tripId: 'trip-changshu-1', category: 'mall',     title: '南通枫叶小镇奥特莱斯',             date: '2026-01-17', place: '',       amount: 0,  note: '' },
    { id: 'r-changshu-1-4', tripId: 'trip-changshu-1', category: 'hotel',     title: '常熟高新区万枫',             date: '2026-01-17', place: '',              amount: 341.64,  note: '含早' },
    { id: 'r-changshu-1-5', tripId: 'trip-changshu-1', category: 'mall',      title: '常熟永旺',             date: '2026-01-17', place: '',        amount: 240.81,  note: '憩泰足浴' },

    
    { id: 'r-changzhou-2-1', tripId: 'trip-changzhou-2', category: 'transport', title: '自驾',               date: '2026-02-21', place: '', amount: 158, note: '油费' },
    { id: 'r-changzhou-2-2', tripId: 'trip-changzhou-2', category: 'hotel',     title: '常州金坛万豪',         date: '2026-02-21', place: '',      amount: 369.08, note: '酒廊早晚餐' },
    { id: 'r-changzhou-2-3', tripId: 'trip-changzhou-2', category: 'mall',     title: '常州星耀城吾悦广场',     date: '2026-02-21', place: '',            amount: 70,  note: '乡村基' },
	{ id: 'r-changzhou-2-4', tripId: 'trip-changzhou-2', category: 'sight',     title: '无锡融创海世界',     date: '2026-02-22', place: '',            amount: 226.8,  note: '海洋馆' },

    { id: 'r-yancheng-1-1', tripId: 'trip-yancheng-1', category: 'transport',     title: '自驾',     date: '2026-04-04', place: '',            amount: 138,  note: '油费' },
    { id: 'r-yancheng-1-2', tripId: 'trip-yancheng-1', category: 'hotel',     title: '盐城万豪',     date: '2026-04-04', place: '',            amount: 510.53,  note: '酒廊早晚餐' },
	{ id: 'r-yancheng-1-3', tripId: 'trip-yancheng-1', category: 'sight',     title: '盐城市博物馆',     date: '2026-04-04', place: '',            amount: 0,  note: '免费景点' },
	
	{ id: 'r-wuxi-1-1', tripId: 'trip-wuxi-1', category: 'transport',     title: '自驾',     date: '2026-05-04', place: '',            amount: 100,  note: '油费、过路费' },
    { id: 'r-wuxi-1-2', tripId: 'trip-wuxi-1', category: 'mall',     title: '靖江印象城',     date: '2026-05-04', place: '',            amount: 50,  note: '乡村基' },
	{ id: 'r-wuxi-1-3', tripId: 'trip-wuxi-1', category: 'hotel',     title: '江阴黄嘉喜来登',     date: '2026-05-04', place: '',            amount: 471.34,  note: '酒廊早晚餐' },
	{ id: 'r-wuxi-1-4', tripId: 'trip-wuxi-1', category: 'mall',     title: '无锡恒隆广场',     date: '2026-05-05', place: '',            amount: 230,  note: '古洋食坊' },
	
	{ id: 'r-suzhou-1-1', tripId: 'trip-suzhou-1', category: 'transport',     title: '自驾',     date: '2026-06-13', place: '',            amount: 250,  note: '油费、过路费' },
    { id: 'r-suzhou-1-2', tripId: 'trip-suzhou-1', category: 'hotel',     title: '苏州科技城源宿',     date: '2026-06-13', place: '',            amount: 0,  note: '积分兑换、早餐' },
	{ id: 'r-suzhou-1-3', tripId: 'trip-suzhou-1', category: 'food',     title: '老乡鸡外卖',     date: '2026-06-13', place: '',            amount: 66,  note: '晚餐' },
	{ id: 'r-suzhou-1-4', tripId: 'trip-suzhou-1', category: 'mall',     title: '苏州宜家',     date: '2026-06-13', place: '',            amount: 124,  note: '午餐' },
	{ id: 'r-suzhou-1-5', tripId: 'trip-suzhou-1', category: 'mall',     title: '苏州开市客',     date: '2026-06-14', place: '',            amount: 384.5,  note: '' },
	{ id: 'r-suzhou-1-6', tripId: 'trip-suzhou-1', category: 'food',     title: '万兴酒店',     date: '2026-06-14', place: '',            amount: 238,  note: '午餐' },
	
	{ id: 'r-taizhou-1-1', tripId: 'trip-taizhou-1', category: 'transport',     title: '自驾',     date: '2026-07-25', place: '',            amount: 200,  note: '油费、过路费' },
    { id: 'r-taizhou-1-2', tripId: 'trip-taizhou-1', category: 'hotel',     title: '泰州万怡',     date: '2026-07-25', place: '',            amount: 0,  note: '积分兑换、酒廊早晚餐' },
	{ id: 'r-taizhou-1-3', tripId: 'trip-taizhou-1', category: 'mall',     title: '泰州万象城',     date: '2026-07-25', place: '',            amount: 0,  note: '迪卡侬' },
	{ id: 'r-taizhou-1-4', tripId: 'trip-taizhou-1', category: 'mall',     title: '泰州天虹',     date: '2026-07-25', place: '',            amount: 0,  note: '' },
	{ id: 'r-taizhou-1-5', tripId: 'trip-taizhou-1', category: 'mall',     title: '泰兴吾悦广场',     date: '2026-07-26', place: '',            amount: 78,  note: '大米先生' },
	
	{ id: 'r-wuxi-2-1', tripId: 'trip-wuxi-2', category: 'transport',     title: '自驾',     date: '2026-08-15', place: '',            amount: 170,  note: '油费、过路费' },
    { id: 'r-wuxi-2-2', tripId: 'trip-wuxi-2', category: 'sight',     title: '小黄鸭乐园',     date: '2026-08-15', place: '',            amount: 73.9,  note: '' },
	{ id: 'r-wuxi-2-3', tripId: 'trip-wuxi-2', category: 'hotel',     title: '无锡水街万达美华',     date: '2026-08-15', place: '',            amount: 217.2,  note: '升级带浴缸房型、送早餐' },
	
	{ id: 'r-changzhou-3-1', tripId: 'trip-changzhou-3', category: 'transport',     title: '自驾',     date: '2026-10-04', place: '',            amount: 45,  note: '电车' },
    { id: 'r-changzhou-3-2', tripId: 'trip-changzhou-3', category: 'hotel',     title: '常州嘉宏美爵',     date: '2026-10-04', place: '',            amount: 785,  note: '送早餐' },
	{ id: 'r-changzhou-3-3', tripId: 'trip-changzhou-3', category: 'food',     title: '仙草园饭店',     date: '2026-10-04', place: '',            amount: 310,  note: '晚餐' },
	{ id: 'r-changzhou-3-4', tripId: 'trip-changzhou-3', category: 'mall',     title: '常州星光天地',     date: '2026-10-05', place: '',            amount: 96,  note: '海洋馆、午餐' },
	
	{ id: 'r-suzhou-2-1', tripId: 'trip-suzhou-2', category: 'transport',     title: '自驾',     date: '2026-11-07', place: '',            amount: 180,  note: '油费、过路费' },
    { id: 'r-suzhou-2-2', tripId: 'trip-suzhou-2', category: 'hotel',     title: '苏州相城万枫',     date: '2026-11-07', place: '',            amount: 291.72,  note: '送早餐' },
	{ id: 'r-suzhou-2-5', tripId: 'trip-suzhou-2', category: 'mall',     title: '苏州高铁新城吾悦广场',     date: '2026-11-07', place: '',            amount: 69,  note: '乡村基午餐' },
	{ id: 'r-suzhou-2-3', tripId: 'trip-suzhou-2', category: 'sight',     title: '苏州阳澄半岛乐园',     date: '2026-11-07', place: '',            amount: 0,  note: '爱文亿兑换' },
	{ id: 'r-suzhou-2-4', tripId: 'trip-suzhou-2', category: 'mall',     title: '苏州开市客',     date: '2026-11-08', place: '',            amount: 328,  note: '' },
	{ id: 'r-suzhou-2-5', tripId: 'trip-suzhou-2', category: 'mall',     title: '张家港曼巴特',     date: '2026-11-08', place: '',            amount: 74,  note: '乡村基午餐' }
  
  
  
  ]
};
