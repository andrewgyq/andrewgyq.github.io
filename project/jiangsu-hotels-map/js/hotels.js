/* 江苏省五星级酒店数据（44 家，覆盖 4 个地级市）
 * 字段：name 酒店名称 / city 地级市 / district 区县 / address 地址 /
 *       lng 经度 / lat 纬度 / source 数据来源 /
 *       openDate 开业时间（字符串，未填写为空串）/ stayed 是否住过（布尔值）
 * 说明：优先采用各地文旅部门公开的星级饭店名录；未公开名录的城市采用知名五星级/豪华酒店。
 *       坐标为依据地址或地标推断的近似位置，用于在省级地图展示分布，不作为导航依据。
 *       开业时间与是否住过为待填写字段，默认空串与 false，请按实际情况补充。
 */
window.JIANGSU_HOTELS = [

  { name: '无锡君来洲际酒店', city: '无锡', district: '梁溪区', address: '', lng: 120.303742, lat: 31.553620, source: '洲际', openDate: '', stayed: false },
  { name: '无锡城中皇冠假日酒店', city: '无锡', district: '梁溪区', address: '', lng: 120.3060, lat: 31.4890, source: '洲际', openDate: '', stayed: false },
  { name: '无锡清名桥英迪格酒店', city: '无锡', district: '梁溪区', address: '', lng: 120.320371, lat: 31.551827, source: '洲际', openDate: '', stayed: false },
  { name: '无锡苏宁JW万豪酒店', city: '无锡', district: '梁溪区', address: '', lng: 120.303104, lat: 31.576225, source: '万豪', openDate: '', stayed: false },
  { name: '无锡茂业万豪酒店', city: '无锡', district: '梁溪区', address: '', lng: 120.309220, lat: 31.550477, source: '万豪', openDate: '', stayed: false },
  { name: '无锡锡喆寓·希尔顿格芮精选', city: '无锡', district: '梁溪区', address: '', lng: 120.297131, lat: 31.572289, source: '希尔顿', openDate: '', stayed: false },
  
  { name: '无锡太湖新城洲际酒店', city: '无锡', district: '滨湖区', address: '', lng: 120.322982, lat: 31.472787, source: '洲际', openDate: '', stayed: false },
  { name: '无锡太湖新城英迪格酒店', city: '无锡', district: '滨湖区', address: '', lng: 120.321932, lat: 31.472456, source: '洲际', openDate: '', stayed: false },
  { name: '无锡太湖华邑酒店', city: '无锡', district: '滨湖区', address: '', lng: 120.307130, lat: 31.479343, source: '洲际', openDate: '', stayed: false },
  { name: '无锡太湖皇冠假日酒店', city: '无锡', district: '滨湖区', address: '', lng: 120.258529, lat: 31.541672, source: '洲际', openDate: '', stayed: false },
  { name: '无锡融创皇冠假日酒店', city: '无锡', district: '滨湖区', address: '', lng: 120.269837, lat: 31.443749, source: '洲际', openDate: '', stayed: false },
  { name: '无锡绿发万豪酒店', city: '无锡', district: '滨湖区', address: '', lng: 120.252206, lat: 31.518497, source: '万豪', openDate: '', stayed: false },
  
  { name: '无锡荡口古镇雅高美憬阁精选酒店', city: '无锡', district: '锡山区', address: '', lng: 120.553239, lat: 31.526630, source: '雅高', openDate: '', stayed: false },
  
  { name: '无锡新湖铂尔曼大酒店', city: '无锡', district: '新吴区', address: '', lng: 120.363192, lat: 31.490355, source: '雅高', openDate: '', stayed: false },
  
  { name: '无锡惠山雅高美爵酒店', city: '无锡', district: '惠山区', address: '', lng: 120.215350, lat: 31.626693, source: '雅高', openDate: '', stayed: false },
  
  { name: '江阴霞客湾观堂臻品之选酒店', city: '无锡', district: '江阴市', address: '', lng: 120.329275, lat: 31.705875, source: '万豪', openDate: '', stayed: false },
  { name: '江阴黄嘉喜来登酒店', city: '无锡', district: '江阴市', address: '酒廊-泳池', lng: 120.2970, lat: 31.9300, source: '万豪', openDate: '2012', stayed: true },
  
  { name: '宜兴富力艾美酒店', city: '无锡', district: '宜兴市', address: '酒廊-泳池', lng: 119.853719, lat: 31.364614, source: '万豪', openDate: '2013', stayed: true },

  { name: '常州武进九洲喜来登酒店', city: '常州', district: '武进区', address: '酒廊-泳池', lng: 119.9300, lat: 31.6900, source: '万豪', openDate: '2012', stayed: false },
  { name: '常州星河万丽酒店', city: '常州', district: '武进区', address: '酒廊-泳池-儿童乐园', lng: 119.842102, lat: 31.684909, source: '万豪', openDate: '2022', stayed: true },
  { name: '常州新城希尔顿酒店', city: '常州', district: '武进区', address: '酒廊-泳池', lng: 119.953742, lat: 31.707505, source: '希尔顿', openDate: '2014', stayed: false },
  { name: '常州富都洲际酒店', city: '常州', district: '武进区', address: '酒廊-泳池', lng: 119.958091, lat: 31.664824, source: '洲际', openDate: '2012', stayed: false },
  
  { name: '常州艾美酒店', city: '常州', district: '新北区', address: '', lng: 120.010486, lat: 31.817795, source: '万豪', openDate: '2026', stayed: false },
  { name: '常州万豪酒店', city: '常州', district: '新北区', address: '酒廊-泳池', lng: 119.972232, lat: 31.814113, source: '万豪', openDate: '2015', stayed: false },
  { name: '常州高新雅高索菲特酒店', city: '常州', district: '新北区', address: '酒廊-泳池', lng: 119.955638, lat: 31.859594, source: '雅高', openDate: '2025', stayed: true },
  
  { name: '常州金坛万豪酒店', city: '常州', district: '金坛区', address: '酒廊-泳池', lng: 119.591034, lat: 31.717694, source: '万豪', openDate: '2022', stayed: true },
  
  { name: '溧阳曲禅里酒店·傲途格精选', city: '常州', district: '溧阳市', address: '泳池', lng: 119.541090, lat: 31.190815, source: '万豪', openDate: '2026', stayed: false },
  { name: '溧阳万豪酒店', city: '常州', district: '溧阳市', address: '酒廊-泳池', lng: 119.492016, lat: 31.390069, source: '万豪', openDate: '2021', stayed: false },

  { name: '苏州丽思卡尔顿酒店', city: '苏州', district: '姑苏区', address: '', lng: 120.597694, lat: 31.311319, source: '万豪', openDate: '2025', stayed: false },
  
  { name: '苏州中惠雅高铂尔曼酒店', city: '苏州', district: '相城区', address: '', lng: 120.638261, lat: 31.373102, source: '雅高', openDate: '2019', stayed: false },
  
  { name: '苏州高新希尔顿酒店', city: '苏州', district: '虎丘区', address: '', lng: 120.464564, lat: 31.367133, source: '希尔顿', openDate: '2020', stayed: false },
  
  { name: '苏州W酒店', city: '苏州', district: '工业园区', address: '', lng: 120.6770, lat: 31.3130, source: '万豪', openDate: '', stayed: false },
  { name: '苏州阳澄湖喜来登酒店', city: '苏州', district: '工业园区', address: '', lng: 120.791591, lat: 31.405349, source: '万豪', openDate: '', stayed: false },
  { name: '苏州凯悦酒店', city: '苏州', district: '工业园区', address: '', lng: 120.6800, lat: 31.3200, source: '凯悦', openDate: '', stayed: false },
  
  { name: '苏州太湖万豪酒店', city: '苏州', district: '吴中区', address: '', lng: 120.394083, lat: 31.221324, source: '万豪', openDate: '2017', stayed: false },
  { name: '苏州太湖万丽酒店', city: '苏州', district: '吴中区', address: '', lng: 120.394083, lat: 31.221324, source: '万豪', openDate: '2018', stayed: false },
  { name: '苏州吴中希尔顿酒店', city: '苏州', district: '吴中区', address: '', lng: 120.585003, lat: 31.185416, source: '希尔顿', openDate: '2022', stayed: false },
 
  { name: '苏州苏州湾艾美酒店', city: '苏州', district: '吴江区', address: '酒廊-泳池', lng: 120.592767, lat: 31.120837, source: '万豪', openDate: '2017', stayed: false },
  { name: '苏州吴江盛虹万丽酒店', city: '苏州', district: '吴江区', address: '酒廊-泳池', lng: 120.613877, lat: 30.904911, source: '万豪', openDate: '2015', stayed: false },
  { name: '苏州东太湖皇冠假日酒店', city: '苏州', district: '吴江区', address: '', lng: 120.609166, lat: 31.134873, source: '洲际', openDate: '2024', stayed: false },
  
  { name: '昆山淀山湖喜来登酒店', city: '苏州', district: '昆山市', address: '酒廊-泳池', lng: 121.020388, lat: 31.143119, source: '万豪', openDate: '2025', stayed: false },
  { name: '水月周庄雅高铂尔曼酒店', city: '苏州', district: '昆山市', address: '', lng: 120.855403, lat: 31.123042, source: '雅高', openDate: '2017', stayed: false },
  { name: '昆山花桥华邑酒店', city: '苏州', district: '昆山市', address: '', lng: 121.113938, lat: 31.291887, source: '洲际', openDate: '2022', stayed: false },
  
  { name: '张家港万豪酒店', city: '苏州', district: '张家港市', address: '酒廊-泳池', lng: 120.574305, lat: 31.871341, source: '万豪', openDate: '2019', stayed: true },
  
  { name: '常熟龙腾希尔顿酒店', city: '苏州', district: '常熟市', address: '酒廊-泳池', lng: 120.762479, lat: 31.639918, source: '希尔顿', openDate: '2024', stayed: true },
  { name: '常熟昆承湖凯悦酒店', city: '苏州', district: '常熟市', address: '', lng: 120.768565, lat: 31.595522, source: '凯悦', openDate: '2023', stayed: false },
  { name: '常熟理文铂尔曼酒店', city: '苏州', district: '常熟市', address: '', lng: 120.938174, lat: 31.744714, source: '雅高', openDate: '2015', stayed: false },
  
  { name: '太仓万豪酒店', city: '苏州', district: '太仓市', address: '', lng: 121.187944, lat: 31.476256, source: '万豪', openDate: '', stayed: false },
  { name: '苏州太仓华发雅高铂尔曼酒店', city: '苏州', district: '太仓市', address: '', lng: 121.127868, lat: 31.431955, source: '雅高', openDate: '', stayed: false },
  

  { name: '南通万豪酒店', city: '南通', district: '崇川区', address: '酒廊-泳池', lng: 120.933136, lat: 31.964989, source: '万豪', openDate: '2022', stayed: true },
  { name: '南通艾美酒店', city: '南通', district: '崇川区', address: '酒廊-泳池-儿童乐园', lng: 120.835932, lat: 32.037682, source: '万豪', openDate: '2024', stayed: true },
  { name: '南通滨江洲际酒店', city: '南通', district: '崇川区', address: '', lng: 120.8700, lat: 31.9900, source: '洲际', openDate: '', stayed: false },
  { name: '南通绿洲国际皇冠假日酒店', city: '南通', district: '崇川区', address: '', lng: 120.859253, lat: 32.055146, source: '洲际', openDate: '', stayed: false },
  { name: '南通炜赋华邑酒店', city: '南通', district: '崇川区', address: '', lng: 120.951221, lat: 31.926134, source: '洲际', openDate: '', stayed: false },
    
  { name: '南通海门希尔顿逸林酒店', city: '南通', district: '海门区', address: '', lng: 121.178340, lat: 31.864995, source: '希尔顿', openDate: '2027', stayed: false },
  { name: '中天钢铁大酒店', city: '南通', district: '海门区', address: '泳池', lng: 121.463208, lat: 32.106768, source: '其他', openDate: '2023', stayed: false },
  
  { name: '启东华邑酒店', city: '南通', district: '启东市', address: '', lng: 121.640808, lat: 31.773700, source: '洲际', openDate: '', stayed: false },
  { name: '启东皇冠假日酒店', city: '南通', district: '启东市', address: '', lng: 121.6600, lat: 31.8100, source: '洲际', openDate: '', stayed: false },
  { name: '启东银洲希尔顿逸林酒店', city: '南通', district: '启东市', address: '', lng: 121.6550, lat: 31.8050, source: '希尔顿', openDate: '', stayed: false },
  
  { name: '如皋皇冠假日酒店', city: '南通', district: '如皋市', address: '', lng: 120.572980, lat: 32.374701, source: '洲际', openDate: '', stayed: false },
  { name: '如皋曙光希尔顿逸林酒店', city: '南通', district: '如皋市', address: '酒廊-泳池', lng: 120.578858, lat: 32.366755, source: '希尔顿', openDate: '2023', stayed: true },
  
  { name: '上海嘉定喜来登酒店', city: '上海', district: '嘉定区', address: '', lng: 121.245800, lat: 31.394559, source: '万豪', openDate: '2015', stayed: false },
  { name: '上海嘉定凯悦酒店', city: '上海', district: '嘉定区', address: '', lng: 121.263171, lat: 31.352113, source: '凯悦', openDate: '2018', stayed: false }
];

/* 我家地址：以红色五角星单独标注，不参与酒店筛选 */
window.HOME_MARKER = {
  name: '首开安澜如院',
  city: '南通',
  district: '崇川区',
  address: '',
  lng: 120.8295,
  lat: 32.0752,
  isHome: true
};
