import { html } from 'fudgel';
import type { LanguageData } from '../../i18n/languages';

// The Simplified Chinese texts of en-us-ride.ts, in the same order
export const zhRide: LanguageData = {
    'ride.page': '行程',
    'tab.speedometer': '车速表',
    'tab.rides': '行程列表',

    // GPS
    'gps.title': 'GPS 速度',
    'gps.explainHtml': html`
        <p>
            此功能使用您手机或电脑的 GPS
            来测量速度、距离和海拔。无论是否连接控制器都可以使用。接下来，您的浏览器会请求权限。
        </p>
        <ul>
            <li>
                您的位置只存储在您录制的行程中，并且只在本设备上。Revvia
                从不上传位置，也没有地图。
            </li>
            <li>
                当您把行程保存为文件以便分享时，除非您选择包含位置和坡道起伏，否则它们不会写入文件。
            </li>
            <li>
                只有在车速表打开或正在录制行程时才使用
                GPS。您可以在这里重新关闭它。
            </li>
        </ul>
    `,
    'gps.turnOn': '打开 GPS',
    'gps.turnOff': '关闭 GPS',
    'gps.signal.checking': '正在检查 GPS',
    'gps.signal.denied':
        '浏览器不允许 Revvia 使用位置信息。请在浏览器的设置中允许此网站使用，并检查定位功能是否已打开。',
    'gps.signal.good': 'GPS 信号良好',
    'gps.signal.lost': '没有 GPS 信号',
    'gps.signal.off': 'GPS 已关闭',
    'gps.signal.unsupported': '此浏览器不向网页提供位置信息。',
    'gps.signal.waiting': '正在等待 GPS。在室外效果最好。',
    'gps.signal.weak': 'GPS 信号弱',
    'gps.accuracy': '位置 ± {accuracy}',
    'gps.derived':
        '本设备不提供速度，因此速度由位置计算得出。它会延迟几秒钟，而且不太精确。',
    'gps.retry': '重试',
    'gps.unknownSpeed': '速度未知',
    'gps.notice':
        '请看路，不要看这里。请在出发前启动，行驶中不要触碰任何东西。这不能代替车辆的车速表。',
    'gps.units': '可以在“应用设置”中更改单位。',

    // Recording
    'ride.start': '开始行程',
    'ride.stop': '停止行程',
    'ride.stopQuestion': '结束此行程？它仍在录制中。',
    'ride.keep': '继续录制',
    'ride.stopStore': '停止并存储',
    'ride.stopping': '正在存储行程',
    'ride.stored': '行程已存储在本设备上。',
    'ride.showStored': '查看此行程',
    'ride.time': '时间',
    'ride.distance': '距离',
    'ride.energy': '消耗的能量',
    'ride.nothing':
        '还没有可录制的内容。请连接控制器，或在“车速表”标签页上打开 GPS。',
    'ride.nothing.denied':
        '还没有可录制的内容。请连接控制器，或允许此网站使用位置信息。',
    'ride.nothing.unsupported': '还没有可录制的内容。请连接控制器。',
    'ride.nothing.lost': '还没有录制任何内容。GPS 没有信号，并且控制器未连接。',
    'ride.nothing.waiting':
        '还没有录制任何内容。GPS 没有信号，并且控制器未连接。',
    'ride.lost': '目前没有录制任何内容。当控制器或 GPS 恢复时，行程会继续。',
    'ride.lost.controller':
        '控制器已不再连接。在您重新连接它之前，只录制 GPS。',
    'ride.noSignal':
        'GPS 没有信号，因此在信号恢复之前，没有速度、距离和海拔。控制器的数据仍在录制。',
    'ride.onlyGps':
        '控制器未连接，因此只录制 GPS，其中包含您的位置。它们保留在本设备上。当您连接控制器时，会加入控制器的数据。',
    'ride.withGps':
        'GPS 已打开，因此行程中也包含您的位置。它们保留在本设备上。',
    'ride.onlyController':
        '没有 GPS 时，就没有速度、距离和海拔。您可以在“车速表”标签页中打开它。',
    'ride.keepOpen':
        '请保持 Revvia 打开并处于前台。浏览器不会向隐藏的页面提供数据。',
    'ride.empty': '没有可录制的内容，因此没有存储行程。',
    'ride.bar': '正在录制行程',
    'ride.bar.cutOff': '上次行程被中断。',
    'ride.bar.problem': '有一个行程出现了问题。',
    'ride.cutOffNews':
        '上次行程被中断，因为页面被关闭或重新加载。到那时为止的所有内容都已存储。现在没有录制任何内容。要继续，请开始新的行程。',

    // List
    'ride.list': '本设备上的行程',
    'ride.none': '还没有行程。',
    'ride.title': '{date}，{time}',
    'ride.noGps': '没有 GPS',
    'ride.distanceUnknown': '距离未知',
    'ride.noController': '没有控制器',
    'ride.energyUnknown': '能量未知',
    'ride.imported': '来自文件',
    'ride.cutOff': '缺少结尾部分',
    'ride.inOtherTab': '正在另一个标签页中录制或打开',
    'ride.open': '查看',
    'ride.openNamed': '查看 {title} 的行程',
    'ride.openFile': '打开行程文件',
    'ride.opening': '正在打开文件。较长的行程可能需要一些时间。',
    'ride.space': '行程大约占用 {used}。大约还可以存储 {left}。',
    'ride.spaceUnknown': '行程大约占用 {used}。',
    'ride.delete': '删除行程',
    'ride.deleteQuestion':
        '从本设备上删除此行程？此操作无法撤销。您已保存的文件会保留。',
    'ride.notExported': '它没有保存在文件中，或者在那之后已更改',

    // One ride
    'ride.back': '所有行程',
    'ride.loading': '正在加载行程',
    'ride.note': '备注',
    'ride.notePlaceholder': '有什么特别之处？例如，更改了某个设置',
    'ride.warning.cutOff':
        '缺少结尾部分，因为页面被关闭，或无法再存储更多内容。',
    'ride.warning.hiddenOnce':
        'Revvia 曾有一次处于后台。数据中有一处空缺，因为这时浏览器会停止提供数据。',
    'ride.warning.hidden':
        'Revvia 曾有 {count} 次处于后台。数据中有空缺，因为这时浏览器会停止提供数据。',
    'ride.warning.clock':
        '本设备的时钟被更改过，或者设备进入过睡眠。时间和时长可能不正确。',
    'ride.warning.distance':
        '距离只在 {all} 中的 {known} 内已知。其余部分没有良好的 GPS 信号，未计算在内。',
    'ride.warning.noDistance':
        '距离未知。GPS 提供了位置，但次数太少、不够精确或没有速度。',
    'ride.warning.calculated':
        '速度由位置计算得出，因为本设备没有提供所有速度。最高速度会太不精确，因此没有显示。',
    'ride.warning.energy':
        '能量只在 {all} 中的 {known} 内已知。其余部分没有控制器的数据，未计算在内。',
    'ride.warning.noEnergy': '能量未知。控制器提供了数值，但次数太少。',
    'ride.warning.settings': '在此行程中，设置或控制器发生了变化。',
    'ride.warning.noHills':
        '保存此文件时没有包含坡道起伏，因此没有海拔。保存文件的人可以选择包含它们。',
    'ride.group.ride': '行程',
    'ride.group.energy': '电池能量',
    'ride.group.heat': '温度',
    'ride.group.rpm': '电机转速与 GPS 速度',
    'ride.group.hills': '坡道起伏（估计值）',
    'ride.number.duration': '时长',
    'ride.number.distance': '距离',
    'ride.number.averageSpeed': '平均速度',
    'ride.number.highestSpeed': '最高速度',
    'ride.number.positive': '消耗（正电流）',
    'ride.number.positivePer': '每 {distance} 消耗',
    'ride.number.negative': '回收（负电流）',
    'ride.number.negativePer': '每 {distance} 回收',
    'ride.number.controllerTempHighest': '控制器，最高值',
    'ride.number.controllerTempLimit': '控制器，限值',
    'ride.number.controllerTempNear': '控制器，与限值相差 {margin} 以内的时间',
    'ride.number.controllerTempOver': '控制器，达到或超过限值的时间',
    'ride.number.motorTempHighest': '电机，最高值',
    'ride.number.motorTempLimit': '电机，第一个限值',
    'ride.number.motorTempNear': '电机，与限值相差 {margin} 以内的时间',
    'ride.number.motorTempOver': '电机，达到或超过限值的时间',
    'ride.number.rpmPerKmh': '每 km/h 的 RPM',
    'ride.number.rpmPerMph': '每 mph 的 RPM',
    'ride.number.rpmSpread': '通常范围，每 {speed}',
    'ride.number.speedAt': '1000 RPM 时的速度',
    'ride.number.climb': '上坡',
    'ride.number.descent': '下坡',
    'ride.number.lift': '上坡所需的能量',
    'ride.number.drop': '下坡释放的能量',
    'ride.range': '{low} 到 {high} {unit}',
    'ride.tooRough': '太粗略，无法判断',
    'ride.help.energy':
        '电池电压乘以电池电流，再累加。负电流很可能是在给电池充电，因为协议文档中的示例把它与“Regen”（再生制动）放在一起。还没有人在车辆上证实这一点。每 {distance} 的数值需要至少 500 m (0.3 mi) 同时具有 GPS 和控制器的数据。',
    'ride.help.heat':
        '这些限值是控制器设置中的限值，达到时控制器开始降低功率。如果这里没有限值，说明没有读取设置。',
    'ride.help.rpm':
        '取自行程中速度稳定在至少 20 km/h (12 mph) 且 GPS 信号良好的部分。要检查仪表：用电机转速 (RPM) 除以同一时刻仪表上的速度。如果结果低于这里的数值，则仪表显示的速度偏高。绝对不要在行驶中读取数字。请让乘客来读，或用摄像机同时拍下两者。',
    'ride.help.rpmMissing':
        '这需要至少 5 段、每段 5 秒的稳定速度，速度至少为 20 km/h (12 mph)，还需要良好的 GPS 信号和控制器。',
    'ride.help.hills':
        '手机提供的海拔常常有 10 m (33 ft) 的误差，而且误差变化缓慢，看起来就像坡。因此手机无法显示小坡。第一个数值只包含至少 {threshold} 的坡。第二个数值包含每一个微小的变化，也包括误差。实际值最有可能在两者之间，但很短的坡可能在两者中都没有。行程最初的海拔常常是错误的，信号丢失之后最初的海拔也是如此。因此，只出现在此后 2 分钟内的坡不计算在内。当两个数值相差太大，或者没有大坡时，就不显示数值。能量只是重量乘以高度。电池提供的能量比这更多，因为一部分以热量的形式损失了。下坡也会推动车辆，所以比较行程时，不要从消耗的能量中减去它。',
    'ride.help.hillsMissing':
        '这需要几乎整个行程都有海拔和良好的 GPS 信号，并且至少 500 m (0.3 mi)。如果在行驶中手机重复同一海拔超过一分钟，则不使用它。',
    'ride.weight': '总重量，单位 {unit}：车辆、驾驶者和载物',
    'ride.weightInvalid': '请输入 {min} 到 {max} {unit} 的重量。',
    'ride.charts': '曲线图',
    'ride.axis': '曲线图横轴',
    'ride.axis.time': '时间',
    'ride.axis.distance': '距离',
    'ride.chartHelp':
        '指向一个曲线图，即可在所有曲线图中看到同一时刻。海拔从起点开始计算。',
    'metric.gpsSpeed': 'GPS 速度',
    'metric.elevation': '海拔变化',

    // File
    'ride.file': '保存为文件',
    'ride.fileHelp':
        '用于备份、另一台设备，或帮助您的人，也包括 AI。文件始终包含所有其他数值、您的备注、重量、日期和时间，以及控制器的设置。只有当您在下面选择时，文件才包含位置、海拔以及上坡和下坡的高度。文件名中的时间是 UTC，因此不会显示您的时区。不会上传任何内容。',
    'ride.includeHills': '包含坡道起伏',
    'ride.includePositions': '包含位置',
    'ride.placesHelp':
        '只与您信任的人分享此文件。它始终包含您的备注、重量、速度、距离，如果连接了控制器，还包含功率。功率也能大致显示哪里是上坡。借助地图，程序有时可以由此推算出您的路线，从而得知您住在哪里。如果包含坡道起伏，就会容易得多。位置则会直接显示出来。用于备份时，请两者都包含。',
    'ride.save': '保存行程文件',

    // Comparing
    'ride.compare': '比较',
    'ride.compareHelp': '把另一个行程显示在此行程旁边，并显示设置有哪些不同。',
    'ride.compareFair':
        '请比较路线相同、天气相似，并且开始时控制器温度相同的行程。否则，即使没有更改设置，温度和能量也会不同。',
    'ride.compareMissing':
        '“-”表示该行程的此项未知。坡的能量需要重量，您可以在每个行程的页面上输入重量。',
    'ride.compareWith': '另一个行程',
    'ride.compareNone': '这需要第二个行程。',
    'ride.compareTitle': '两个行程',
    'ride.compareBack': '返回行程',
    'ride.first': '第一个',
    'ride.second': '第二个',
    'ride.value': '数值',
    'ride.settings': '不同的设置',
    'ride.settingsSame': '设置相同。',
    'ride.settingsUnknown': '其中一个行程的设置没有读取，因此无法比较。',
};
