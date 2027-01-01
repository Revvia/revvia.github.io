# Simplified Chinese (`zh`)

- **Made by:** Machine
- **Checked by a native speaker:** No
- **Checked by a second translator:** Yes, on 2026-12-28, by an AI and not by a native speaker: every text against the English. The texts about Revvia CAN Bridge: on 2026-12-31, in the same way
- **Terms translated back by a second translator:** Version 3: yes, on 2026-12-31 (the clause about firmware; the rest on 2026-12-28), by an AI and not by a native speaker
- **`adapter.ts`:** Made and checked by two different AIs (Claude), not by a native speaker, on 2026-12-31

Texts with a number need only one form.

## Glossary

What the words mean is in [the shared glossary](../README.md#glossary).

| English                                 | Simplified Chinese             |
| --------------------------------------- | ------------------------------ |
| controller                              | 控制器                         |
| driver (software)                       | 驱动程序                       |
| rider, driver                           | 驾驶者                         |
| vehicle                                 | 车辆                           |
| original software                       | 原版软件                       |
| settings                                | 设置                           |
| live data                               | 实时数据                       |
| dashboard                               | 数据面板                       |
| display, speedometer                    | 仪表，车速表                   |
| fault                                   | 故障                           |
| problem report                          | 问题报告                       |
| author                                  | 作者                           |
| to store                                | 存储                           |
| to save                                 | 保存                           |
| to record, recording                    | 录制                           |
| to upload                               | 上传。固件：刷写               |
| to discard                              | 放弃                           |
| to undo                                 | 撤销                           |
| battery                                 | 电池                           |
| battery current, bus current            | 电池电流，母线电流             |
| phase current                           | 相线电流                       |
| voltage                                 | 电压                           |
| rated voltage                           | 额定电压                       |
| overvoltage, undervoltage               | 过压，欠压                     |
| overcurrent                             | 过流                           |
| limit                                   | 限值                           |
| throttle                                | 转把                           |
| closed throttle, full throttle          | 转把未转动（松开），转把转到底 |
| gear: low, mid, high, sport             | 档位：低速、中速、高速、运动   |
| motor with a gearbox                    | 带变速箱的电机                 |
| reverse                                 | 倒车                           |
| park                                    | 驻车（P 档）                   |
| side stand                              | 边撑                           |
| brake lever, brake switch               | 刹车手柄，刹车开关             |
| regenerative braking, regen             | 再生制动                       |
| flux weakening                          | 弱磁                           |
| pole pairs                              | 极对数                         |
| Hall sensor                             | 霍尔传感器                     |
| to run away                             | 飞车                           |
| driven wheel                            | 驱动轮                         |
| hub motor, mid-drive motor              | 轮毂电机，中置电机             |
| soft start                              | 软启动                         |
| safe start                              | 安全启动                       |
| walk assist                             | 移车助力                       |
| cruise control                          | 巡航                           |
| speed limiter                           | 限速                           |
| hill descent control, hill hold control | 下坡电刹车辅助，坡道驻车辅助   |
| limp home                               | 跛行模式                       |
| main relay, pre-charge                  | 主继电器，预充电               |
| port                                    | 端口。USB：接口                |
| function (of a port)                    | 功能                           |
| momentary                               | 点动                           |
| active high, active low                 | 高电平有效，低电平有效         |
| calibration                             | 标定                           |
| CAN bus                                 | CAN 总线                       |
| CAN ID                                  | CAN ID                         |
| serial port                             | 串口                           |
| to confirm (frames)                     | 应答                           |
| to disturb (the CAN bus)                | 干扰                           |
| to only listen, listen-only             | 只监听                         |
| frame                                   | 帧                             |
| adapter                                 | 适配器                         |
| plug                                    | 插头                           |
| serial connector                        | 串口接头                       |
| terminating resistor                    | 终端电阻                       |
| mark                                    | 标记                           |
| script (list of lines to do)            | 步骤清单                       |
| ride                                    | 行程                           |
| elevation                               | 海拔                           |
| hill, climb, descent                    | 坡，上坡，下坡                 |
| key interlock                           | 钥匙联锁。Unsure, see below    |
| position                                | 位置                           |
| graph                                   | 曲线图                         |
| tab, page                               | 标签页（of the app），页面     |
| backup                                  | 备份                           |
| terms of use                            | 使用条款                       |
| to restart, restart                     | 重启                           |
| to write, a write                       | 写入                           |
| to read back                            | 回读                           |
| self-learning                           | 自学习                         |
| brand                                   | 品牌                           |
| factory mode                            | 工厂模式                       |
| data without a known meaning            | 含义未知的数据                 |
| remote control                          | 远程控制                       |
| to take control                         | 接管控制                       |
| throttle calibration                    | 转把标定                       |
| proof of a restart                      | 重启的证据                     |
| flux weakening coefficient              | 弱磁系数                       |
| charging current limit                  | 充电电流限值                   |
| supply wire, signal wire, ground wire   | 供电线、信号线、地线           |
| probe (of a multimeter)                 | 表笔                           |
| firmware                                | 固件                           |
| board                                   | 开发板                         |
| to install                              | 安装                           |
| to overwrite                            | 覆盖                           |
| light (of the adapter)                  | 灯                             |

Words of the original software in Chinese (see `src/controller/layout.ts`) are used where it has them, such as 软欠压, 欠压回差, 标定, 弱磁, 移车助力 and 安全启动. 一线通 is the common Chinese name of the one-wire signal. In a sentence that quotes an English name of the original software, the Chinese one is in brackets behind it. Where that one has a number, such as 调整系数1, it is left out, because the tests compare the numbers.

Texts in HTML must not have a line break between two Chinese characters: the browser shows it as a space.

**For a native speaker who knows Votol to decide:** "跛行模式" for limp home, "钥匙联锁" for key interlock, "驻车保持检测" for park hold detection, "阻尼" for damping, "过调制" for overmodulation, "滑行使能" for coasting enable, "驱动故障" (`fault.19`), "双模" or "双电压" for dual voltage, and the brands 绿源, 立马 and 绿佳 (`option.brand`), which are only known as Lvyuan, Lima and Lvjia. The Chinese name of Guangyang is not certain (maybe 光阳), so it stays in Latin letters.
