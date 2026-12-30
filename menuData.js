// عدّل الأسعار والمنتجات من هنا. p = [سنجل, دبل] أو [سعر واحد]
window.MENU={
 delivery:45, firstOff:30, // نسبة خصم أول طلب
 wa:'201142232930',
 cats:[['beef','برجر لحم'],['chicken','فراخ'],['mix','ميكس سبيشيال'],['side','إضافات ومشروبات']],
 items:[
 ['medium','beef','ميديم','Medium','برجر 100 جرام',[80,140],{img:'medium',ill:1}],
 ['classic','beef','كلاسيك','Classic','برجر لحم 150 جرام',[110,195],{img:'classic',ill:1,best:1}],
 ['mozz','beef','هاوس موتزاريلا','House Mozzarella','محشي موتزاريلا',[140,250],{img:'mozz',ill:1,best:1}],
 ['mush','beef','هاوس مشروم','House Mushroom','محشي موتزاريلا مع قطع مشروم',[150,270],{img:'mush'}],
 ['hotdog','beef','هاوس هوت دوج','House Hot Dog','محشي موتزاريلا مع قطع هوت دوج',[155,280],{img:'hotdog',best:1}],
 ['sticks','beef','هاوس ستيكس','House Sticks','برجر مع أصابع موتزاريلا',[170],{img:'sticks'}],
 ['onion','beef','أنيون روست بيف','Onion Roast Beef','بصل مقرمش وروست بيف',[175],{img:'onion'}],
 ['chili','beef','هاوس تشيلي فاير','House Chili Fire','برجر موتزاريلا مع هالابينو',[160],{img:'chili'}],
 ['grill','chicken','تشيكن جريل','Chicken Grill','صدور فراخ مشوية على الفحم',[150],{img:'grill',ill:1,best:1}],
 ['strips','chicken','تشيكن استربس','Chicken Strips','قطع فراخ استربس',[135],{img:'strips'}],
 ['cburger','chicken','تشيكن برجر','Chicken Burger','برجر فراخ',[145],{img:'cburger'}],
 ['cheddar','chicken','تشيدر تشيكن','Cheddar Chicken','برجر فراخ بالشيدر',[150],{img:'cheddar',ill:1}],
 ['zinger','chicken','هاوس زنجر','House Zinger','صدور فراخ مقرمشة بخلطة BUDA الخاصة، لفترة محدودة',[80],{img:'zinger',was:100}],
 ['smix','mix','استربس ميكس','Strips Mix','برجر 100 جرام مع قطع استربس',[150],{img:'smix',ill:1}],
 ['cmix','mix','تشيكن ميكس','Chicken Mix','صدور فراخ مشوية مع قطع استربس',[150],{img:'cmix',ill:1}],
 ['hmix','mix','هاوس ميكس','House Mix','برجر 150 جرام مع قطع صدور فراخ 150 جرام',[230],{img:'hmix',ill:1}],
 ['combo','side','بطاطس + بيبسي','Fries + Pepsi','',[60],{img:'combo',was:65}],
 ['fries','side','بطاطس','Fries','',[35],{img:'fries'}],['pepsi','side','بيبسي','Pepsi','',[30],{img:'pepsi'}],['water','side','مياه','Water','',[10],{img:'water'}],
 ['msticks','side','أصابع موتزاريلا','Mozzarella Sticks','',[70],{img:'msticks',x:1}],['rings','side','حلقات بصل','Onion Rings','',[30],{img:'rings',x:1}],
 ['roast','side','روست بيف','Roast Beef','',[25],{img:'roast',x:1}],['mushroom','side','مشروم','Mushroom','',[20],{img:'mushroom',x:1}],
 ['jala','side','هالابينو','Jalapeño','',[20],{img:'jala',x:1}],['sauce','side','صوص','Sauces','',[20],{img:'sauce',x:1}]
 ]};
