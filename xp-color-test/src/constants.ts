export interface Question {
  id: string;
  dimension: string;
  text: string;
  options: {
    text: string;
    score: number; // 1-4 scale for the dimension
  }[];
}

export interface Dimension {
  id: string;
  name: string;
  description: string;
  interpretation: string;
  color: string;
}

export const DIMENSIONS: Dimension[] = [
  { id: 'K1', name: '掌控', description: '喜欢主导、制定规则、掌握主动权', interpretation: '你内心深处潜藏着强大的领导欲与掌控欲。在亲密关系中，你更倾向于成为规则的制定者，通过引导和支配来获得心理上的满足感与安全感。', color: '#8BA4B8' },
  { id: 'K2', name: '臣服', description: '喜欢听话、被引导、交出控制权', interpretation: '你享受交出控制权带来的极致放松。在被引导和支配的过程中，你能够卸下现实生活的重担，体验到一种纯粹的、被包裹的归属感。', color: '#C2A8D4' },
  { id: 'K3', name: '4i', description: '对特定身份、权力关系的深度沉浸', interpretation: '你对打破常规的权力结构有着浓厚兴趣。无论是女攻男受还是其他逆差模式，你更看重身份错位带来的张力与情感深度。', color: '#A8D4C2' },
  { id: 'K4', name: '纯爱', description: '追求情感唯一性、纯粹的爱与被爱', interpretation: '你是情感上的理想主义者。对你而言，性与爱是不可分割的整体，身心的绝对忠诚与唯一性是你获得快感的前提。', color: '#D4C2A8' },
  { id: 'K5', name: 'NTR', description: '对背德、占有权丧失、禁忌关系的幻想', interpretation: '你对禁忌与背德感有着独特的敏感度。在占有权丧失或被挑战的幻想中，你体验到一种撕裂般的、极具冲击力的快感。', color: '#D4A8A8' },
  { id: 'K6', name: '同性', description: '对同性别的吸引力与探索欲', interpretation: '你对同性之间的情感纽带与身体吸引保持着高度的开放性，渴望探索同性关系中特有的共鸣与张力。', color: '#A8A8D4' },
  { id: 'K7', name: '跨性', description: '对跨性别、模糊性别界限的兴趣', interpretation: '你被模糊的性别界限所吸引。跨越传统的性别定义对你而言是一种审美的升华，也是对自我认知的一种深度探索。', color: '#B8C28B' },
  { id: 'K8', name: '群体', description: '对多人、复杂社交环境下的性幻想', interpretation: '你对复杂的人际互动与社交环境下的性张力充满好奇。在多人的场域中，你更容易被那种混乱而又充满能量的氛围所唤起。', color: '#C28BB8' },
  { id: 'K9', name: '恋物', description: '对特定物品、局部、材质的深度迷恋', interpretation: '你对特定的视觉或触觉元素有着极强的执念。某些材质、局部或物品是你通往快感世界的关键钥匙。', color: '#6366f1' },
  { id: 'K10', name: '暴露', description: '在被观察或展示中获得快感', interpretation: '展示自我对你而言是一种强大的赋能。在被观察或展示的过程中，你体验到一种混合着羞耻与自豪的复杂快感。', color: '#F472B6' },
  { id: 'K11', name: '窥视', description: '在观察他人或秘密中获得快感', interpretation: '你是一个敏锐的观察者。在秘密观察或窥视的过程中，你获得了一种掌控全局的上帝视角，从而产生强烈的心理快感。', color: '#34D399' },
  { id: 'K12', name: '强制', description: '对违抗、强迫、挣扎情节的幻想', interpretation: '你对违抗与强迫带来的张力情有独钟。在挣扎与占有的博弈中，你体验到一种原始而纯粹的生命能量爆发。', color: '#FBBF24' },
  { id: 'K13', name: '角色扮演', description: '通过身份切换获得沉浸式体验', color: '#60A5FA', interpretation: '你拥有丰富的想象力。通过切换不同的身份与设定，你能够暂时脱离现实自我，在虚构的剧场中探索多样的快感。' },
  { id: 'K14', name: '疼痛', description: '对痛觉与快感交织的接受度', interpretation: '你对痛觉有着独特的转化能力。在痛与快的边缘，你能够触碰到意识的最深处，体验到一种极致的清醒与沉沦。', color: '#A78BFA' },
  { id: 'K15', name: '羞辱', description: '通过言语或行为的贬低获得快感', interpretation: '你对言语或行为上的贬低有着极高的心理耐受与转化力。这种羞耻感对你而言是通往深度情感连接的捷径。', color: '#F87171' },
  { id: 'K16', name: '征服', description: '通过攻陷对方心防或身体获得快感', interpretation: '你享受攻城略地的快感。通过攻陷对方的心理或身体防线，你获得了一种确认自我价值与力量的巅峰体验。', color: '#FB923C' },
  { id: 'K17', name: '叛逆', description: '对常规、禁令、传统的挑战欲', interpretation: '你是一个规则的挑战者。对常规与禁令的违抗是你快感的核心来源，你渴望在禁区中寻找真实的自我。', color: '#4ADE80' },
  { id: 'K18', name: '情调', description: '对环境、氛围、前戏的极致追求', interpretation: '你是一个感官的艺术家。对你而言，性不仅仅是身体的接触，更是环境、氛围与情感铺垫共同构成的交响乐。', color: '#2DD4BF' },
];

export const QUESTIONS: Question[] = [
  // D1: 掌控/臣服 (Power Spectrum)
  {
    id: 'd1_1',
    dimension: 'K1',
    text: '在亲密互动中，你更想当“发号施令”的还是“绝对服从”的？',
    options: [
      { text: '绝对的主导者（当爹）', score: 4 },
      { text: '倾向于主导', score: 3 },
      { text: '倾向于服从', score: 2 },
      { text: '完全的臣服者（当狗）', score: 1 },
    ],
  },
  {
    id: 'd1_2',
    dimension: 'K3',
    text: '你怎么看“4i”（女攻男受/逆差）这种模式？',
    options: [
      { text: '天菜！我的理想型', score: 4 },
      { text: '有点意思，想试试', score: 3 },
      { text: '不理解但尊重', score: 2 },
      { text: '达咩，接受不了', score: 1 },
    ],
  },
  {
    id: 'd1_3',
    dimension: 'K15',
    text: '如果对方对你使用“羞辱性”的称呼，你的反应是？',
    options: [
      { text: '极度兴奋，很吃这一套', score: 1 },
      { text: '觉得是种情趣', score: 2 },
      { text: '有点尴尬，勉强配合', score: 3 },
      { text: '感到被冒犯，坚决拒绝', score: 4 },
    ],
  },
  {
    id: 'd1_4',
    dimension: 'K12',
    text: '你享受那种“被迫挣扎”或“强行占有”的剧情设定吗？',
    options: [
      { text: '非常带感，经常幻想', score: 4 },
      { text: '偶尔尝试，觉得刺激', score: 3 },
      { text: '有点抵触', score: 2 },
      { text: '完全无法接受', score: 1 },
    ],
  },
  {
    id: 'd1_5',
    dimension: 'K2',
    text: '在关系中，你是否渴望被对方“完全掌控”生活细节？',
    options: [
      { text: '是的，渴望被支配感', score: 1 },
      { text: '可以接受部分', score: 2 },
      { text: '更喜欢平等', score: 3 },
      { text: '我才是掌控一切的人', score: 4 },
    ],
  },
  {
    id: 'd1_6',
    dimension: 'K16',
    text: '“跪下”这个动作在你的XP系统里代表？',
    options: [
      { text: '至高无上的征服快感', score: 4 },
      { text: '一种神圣的臣服仪式', score: 1 },
      { text: '普通的情趣动作', score: 2 },
      { text: '毫无感觉或反感', score: 3 },
    ],
  },

  // D2: 纯爱/牛头人 (Emotional Connection)
  {
    id: 'd2_1',
    dimension: 'K4',
    text: '你怎么看“纯爱”（身心1v1，高度忠诚）？',
    options: [
      { text: '这是我的信仰，唯一的追求', score: 4 },
      { text: '非常向往，认为这样最美', score: 3 },
      { text: '觉得有点理想化', score: 2 },
      { text: '觉得无聊，更喜欢刺激', score: 1 },
    ],
  },
  {
    id: 'd2_2',
    dimension: 'K5',
    text: '“牛头人”（NTR/背叛/夺取）剧情，你看了会？',
    options: [
      { text: '感到生理性的厌恶', score: 4 },
      { text: '不太喜欢，觉得压抑', score: 3 },
      { text: '觉得有点刺激，能看下去', score: 2 },
      { text: '非常兴奋，核心XP之一', score: 1 },
    ],
  },
  {
    id: 'd2_3',
    dimension: 'K5',
    text: '你认为“背德感”（如偷情、禁忌关系）是性唤起的加分项吗？',
    options: [
      { text: '绝对是，越禁忌越兴奋', score: 1 },
      { text: '挺有吸引力的', score: 2 },
      { text: '一般，更看重感情', score: 3 },
      { text: '完全不，觉得肮脏', score: 4 },
    ],
  },
  {
    id: 'd2_4',
    dimension: 'K4',
    text: '如果伴侣在幻想中与他人亲密，你会？',
    options: [
      { text: '绝对不行，会觉得被背叛', score: 4 },
      { text: '会有点不舒服', score: 3 },
      { text: '可以接受，幻想是自由的', score: 2 },
      { text: '甚至觉得这样很刺激（绿帽倾向）', score: 1 },
    ],
  },
  {
    id: 'd2_5',
    dimension: 'K5',
    text: '你更容易因“性”生“爱”，还是因“爱”生“性”？',
    options: [
      { text: '必须先有深厚的爱', score: 4 },
      { text: '倾向于先有爱', score: 3 },
      { text: '倾向于先有性', score: 2 },
      { text: '性与爱完全可以独立', score: 1 },
    ],
  },

  // D3: 性向雷达 (Attraction Breadth)
  {
    id: 'd3_1',
    dimension: 'K6',
    text: '“触手”这类非人元素，在你的XP里是？',
    options: [
      { text: '核心要素，好这口', score: 4 },
      { text: '调味剂，偶尔看看', score: 3 },
      { text: '雷区，爬开', score: 1 },
      { text: '啥是触手？（纯洁脸）', score: 2 },
    ],
  },
  {
    id: 'd3_2',
    dimension: 'K7',
    text: '你对“跨性别者”或性别模糊的人会有感觉吗？',
    options: [
      { text: '非常感兴趣，觉得很迷人', score: 4 },
      { text: '偶尔会觉得很有魅力', score: 3 },
      { text: '很少会有', score: 2 },
      { text: '完全没有感觉', score: 1 },
    ],
  },
  {
    id: 'd3_3',
    dimension: 'K8',
    text: '你对“多人运动”的接受程度是？',
    options: [
      { text: '非常向往，想尝试', score: 4 },
      { text: '有点好奇，但仅限幻想', score: 3 },
      { text: '不太能接受', score: 2 },
      { text: '完全无法接受，甚至恐惧', score: 1 },
    ],
  },
  {
    id: 'd3_4',
    dimension: 'K6',
    text: '你会对“二次元”或“虚拟角色”产生比真人更强的性冲动吗？',
    options: [
      { text: '纸片人才是真爱', score: 4 },
      { text: '经常会有', score: 3 },
      { text: '极少', score: 2 },
      { text: '从未有过', score: 1 },
    ],
  },
  {
    id: 'd3_5',
    dimension: 'K7',
    text: '你是否会被一个人的“才华”或“大脑”直接诱发性冲动（智性恋）？',
    options: [
      { text: '经常如此，大脑是最性感的器官', score: 4 },
      { text: '会，很有魅力', score: 3 },
      { text: '偶尔', score: 2 },
      { text: '基本不会，更看重外在', score: 1 },
    ],
  },

  // D4: 身体/恋物 (Sensory Focus)
  {
    id: 'd4_1',
    dimension: 'K9',
    text: '你对“恋足”（足控）或特定的身体局部有执念吗？',
    options: [
      { text: '核心兴奋点，没有就没感觉', score: 4 },
      { text: '非常有吸引力', score: 3 },
      { text: '一般，能接受', score: 2 },
      { text: '完全不理解', score: 1 },
    ],
  },
  {
    id: 'd4_2',
    dimension: 'K10',
    text: '“制服”在你的互动中占据什么位置？',
    options: [
      { text: '必不可少的兴奋剂', score: 4 },
      { text: '很有感觉，能增加气氛', score: 3 },
      { text: '偶尔尝试', score: 2 },
      { text: '没感觉，觉得麻烦', score: 1 },
    ],
  },
  {
    id: 'd4_3',
    dimension: 'K11',
    text: '你喜欢在互动中加入“轻微疼痛”（如咬痕、抓痕）吗？',
    options: [
      { text: '渴望更强烈的痛感', score: 4 },
      { text: '是爱意的勋章，很带感', score: 3 },
      { text: '可以忍受', score: 2 },
      { text: '纯粹的痛苦，不喜欢', score: 1 },
    ],
  },
  {
    id: 'd4_4',
    dimension: 'K9',
    text: '“脏话”或“言语羞辱”对你来说是？',
    options: [
      { text: '极大的催情剂', score: 4 },
      { text: '很有感觉', score: 3 },
      { text: '有点尴尬', score: 2 },
      { text: '极大的侮辱，会立刻停止', score: 1 },
    ],
  },
  {
    id: 'd4_5',
    dimension: 'K10',
    text: '你对“气味”（如香水、体味、特定材质味）敏感吗？',
    options: [
      { text: '非常大，是我的核心开关', score: 4 },
      { text: '挺大的', score: 3 },
      { text: '一般', score: 2 },
      { text: '几乎没感觉', score: 1 },
    ],
  },

  // D5: 颅内剧场 (Fantasy Dimension)
  {
    id: 'd5_1',
    dimension: 'K12',
    text: '你是否幻想过“公共场所但未被发现”的设定？',
    options: [
      { text: '极度向往这种冒险感', score: 4 },
      { text: '非常刺激，心跳加速', score: 3 },
      { text: '有点压力', score: 2 },
      { text: '只会感到害怕和紧张', score: 1 },
    ],
  },
  {
    id: 'd5_2',
    dimension: 'K13',
    text: '你偏好“清醒的沉沦”还是“纯粹的欢愉”剧情？',
    options: [
      { text: '沉迷于那种无法自拔的堕落感', score: 4 },
      { text: '喜欢带点挣扎和沉沦感', score: 3 },
      { text: '倾向于欢愉', score: 2 },
      { text: '只想要开心的互动', score: 1 },
    ],
  },
  {
    id: 'd5_3',
    dimension: 'K12',
    text: '你是否幻想过“性别转换”或“变身”类的剧情？',
    options: [
      { text: '经常幻想，觉得极度刺激', score: 4 },
      { text: '偶尔好奇', score: 3 },
      { text: '很少', score: 2 },
      { text: '从未有过', score: 1 },
    ],
  },
  {
    id: 'd5_4',
    dimension: 'K13',
    text: '哪种剧情设定你最带感？',
    options: [
      { text: '极端的处境（如末日、监禁）', score: 4 },
      { text: '有身份差（如师生、上下级）', score: 3 },
      { text: '浪漫的约会场景', score: 2 },
      { text: '平淡温馨的日常', score: 1 },
    ],
  },
  {
    id: 'd5_5',
    dimension: 'K12',
    text: '你会在脑海中反复打磨一个完整的“性爱剧本”吗？',
    options: [
      { text: '是的，我是自己的导演', score: 4 },
      { text: '经常会有片段', score: 3 },
      { text: '偶尔', score: 2 },
      { text: '从不幻想，只看当下', score: 1 },
    ],
  },

  // D6: 关系模式 (Relationship Form)
  {
    id: 'd6_1',
    dimension: 'K18',
    text: '你的“醋劲”大吗？',
    options: [
      { text: '极大，完全不能接受伴侣看别人', score: 4 },
      { text: '比较大', score: 3 },
      { text: '一般，有基本占有欲', score: 2 },
      { text: '很小，觉得大家都是自由的', score: 1 },
    ],
  },
  {
    id: 'd6_2',
    dimension: 'K16',
    text: '你能接受“开放式关系”吗？',
    options: [
      { text: '坚决反对，必须绝对排他', score: 4 },
      { text: '不太能接受', score: 3 },
      { text: '可以理解，但不一定尝试', score: 2 },
      { text: '非常向往，认为这更人性化', score: 1 },
    ],
  },
  {
    id: 'd6_3',
    dimension: 'K18',
    text: '你理想中的长期关系，是否包含“允许对方有偶尔的身体出轨”？',
    options: [
      { text: '绝对不行，零容忍', score: 4 },
      { text: '很难接受', score: 3 },
      { text: '如果提前沟通好，可以考虑', score: 2 },
      { text: '完全可以，身体是自由的', score: 1 },
    ],
  },
  {
    id: 'd6_4',
    dimension: 'K16',
    text: '你认为“婚姻”是性生活的终点还是保障？',
    options: [
      { text: '神圣的保障，必须忠诚', score: 4 },
      { text: '一种契约，尽量遵守', score: 3 },
      { text: '可能会导致平淡', score: 2 },
      { text: '束缚人性的枷锁', score: 1 },
    ],
  },
  {
    id: 'd6_5',
    dimension: 'K18',
    text: '你更倾向于“灵魂伴侣”还是“身体伴侣”？',
    options: [
      { text: '必须灵魂高度契合', score: 4 },
      { text: '倾向于灵魂', score: 3 },
      { text: '倾向于身体', score: 2 },
      { text: '只要身体合拍就行', score: 1 },
    ],
  },

  // D7: 道德底线 (Moral Elasticity)
  {
    id: 'd7_1',
    dimension: 'K17',
    text: '你觉得社会对“性”的道德标准是？',
    options: [
      { text: '太松了，应该更保守', score: 1 },
      { text: '正好', score: 2 },
      { text: '太严了，压抑人性', score: 3 },
      { text: '完全没必要有道德约束', score: 4 },
    ],
  },
  {
    id: 'd7_2',
    dimension: 'K15',
    text: '你认为只要自愿、成人、安全，任何偏好都应被允许吗？',
    options: [
      { text: '完全同意，这是基本人权', score: 4 },
      { text: '基本同意', score: 3 },
      { text: '大部分可以，但要有底线', score: 2 },
      { text: '不，有些东西就是违背天理的', score: 1 },
    ],
  },
  {
    id: 'd7_3',
    dimension: 'K17',
    text: '你觉得“乱伦”类的虚构剧情（如德骨）在艺术作品中出现是？',
    options: [
      { text: '完全可以接受，虚构不等于现实', score: 4 },
      { text: '可以作为一种禁忌美学存在', score: 3 },
      { text: '有点不适', score: 2 },
      { text: '极度反感，认为不应存在', score: 1 },
    ],
  },
  {
    id: 'd7_4',
    dimension: 'K15',
    text: '如果你的XP被大众认为是不道德的，你会？',
    options: [
      { text: '坚持自我，认为大众太保守', score: 4 },
      { text: '在私下里坚持', score: 3 },
      { text: '感到愧疚并尝试改变', score: 2 },
      { text: '彻底放弃并自我谴责', score: 1 },
    ],
  },
  {
    id: 'd7_5',
    dimension: 'K17',
    text: '你认为“性”是否应该完全去罪化，只要不伤害他人？',
    options: [
      { text: '完全同意，法律不应干涉私域', score: 4 },
      { text: '基本同意', score: 3 },
      { text: '需要一定的法律底线', score: 2 },
      { text: '法律应严格规范性行为', score: 1 },
    ],
  },

  // D8: 自我探索 (Self-Acceptance)
  {
    id: 'd8_1',
    dimension: 'K14',
    text: '你觉得自己那些“奇怪”的XP，正常吗？',
    options: [
      { text: '觉得这是我的独特魅力', score: 4 },
      { text: '觉得挺正常的，大家都有', score: 3 },
      { text: '有时会怀疑自己', score: 2 },
      { text: '觉得自己是个怪物，很痛苦', score: 1 },
    ],
  },
  {
    id: 'd8_2',
    dimension: 'K14',
    text: '你曾为自己的某些XP感到羞耻或困惑吗？',
    options: [
      { text: '从未有过，我非常坦然', score: 4 },
      { text: '很少，基本能自我调节', score: 3 },
      { text: '偶尔会困惑', score: 2 },
      { text: '经常感到极度羞耻', score: 1 },
    ],
  },
  {
    id: 'd8_3',
    dimension: 'K14',
    text: '你觉得XP应该被“治疗”或“矫正”吗？',
    options: [
      { text: '绝对不，应该被庆祝', score: 4 },
      { text: '不应该，这是天性', score: 3 },
      { text: '看是否影响生活', score: 2 },
      { text: '是的，如果不符合主流', score: 1 },
    ],
  },
  {
    id: 'd8_4',
    dimension: 'K14',
    text: '你会主动探索自己更奇怪、更深的XP吗？',
    options: [
      { text: '非常有探索欲，想挖掘极限', score: 4 },
      { text: '会偶尔尝试新领域', score: 3 },
      { text: '随缘，不主动', score: 2 },
      { text: '绝对不会，甚至想逃避', score: 1 },
    ],
  },
  {
    id: 'd8_5',
    dimension: 'K14',
    text: '你是否愿意为了迎合伴侣而隐藏自己真实的XP？',
    options: [
      { text: '绝对不会，真实最重要', score: 4 },
      { text: '尽量不隐藏', score: 3 },
      { text: '会根据对方的接受度隐藏一部分', score: 2 },
      { text: '会完全隐藏，怕吓到对方', score: 1 },
    ],
  },

  // Additional questions to fill the batch
  {
    id: 'd1_7',
    dimension: 'K2',
    text: '你享受那种“被锁住”或“被限制行动”的感觉吗？',
    options: [
      { text: '非常着迷，喜欢这种无力感', score: 1 },
      { text: '挺有意思的', score: 2 },
      { text: '一般', score: 3 },
      { text: '感到恐慌和排斥', score: 4 },
    ],
  },
  {
    id: 'd2_6',
    dimension: 'K4',
    text: '你认为“偷情”剧情中的刺激感主要来源于？',
    options: [
      { text: '对规则的践踏', score: 1 },
      { text: '被发现的风险', score: 2 },
      { text: '对伴侣的愧疚感', score: 3 },
      { text: '我不喜欢这种剧情', score: 4 },
    ],
  },
  {
    id: 'd3_6',
    dimension: 'K8',
    text: '你对“福瑞”（兽人/Furry）文化的看法是？',
    options: [
      { text: '非常戳我，很性感', score: 4 },
      { text: '觉得挺萌的，能接受', score: 3 },
      { text: '不太理解', score: 2 },
      { text: '完全无法接受', score: 1 },
    ],
  },
  {
    id: 'd4_6',
    dimension: 'K11',
    text: '你对“窥视”或“被窥视”有特殊感觉吗？',
    options: [
      { text: '极度兴奋', score: 4 },
      { text: '挺刺激的', score: 3 },
      { text: '有点尴尬', score: 2 },
      { text: '完全没感觉', score: 1 },
    ],
  },
  {
    id: 'd5_6',
    dimension: 'K13',
    text: '你是否幻想过“非人类力量”对你的绝对压制？',
    options: [
      { text: '经常幻想，很有安全感', score: 4 },
      { text: '偶尔好奇', score: 3 },
      { text: '很少', score: 2 },
      { text: '从未有过', score: 1 },
    ],
  },
  {
    id: 'd6_6',
    dimension: 'K16',
    text: '你认为“性伴侣”和“生活伴侣”必须是同一个人吗？',
    options: [
      { text: '绝对必须，否则是背叛', score: 4 },
      { text: '最好是', score: 3 },
      { text: '可以不是', score: 2 },
      { text: '完全没必要', score: 1 },
    ],
  },
  {
    id: 'd7_6',
    dimension: 'K15',
    text: '你觉得“羞耻感”在性爱中扮演什么角色？',
    options: [
      { text: '最好的调味品', score: 4 },
      { text: '偶尔需要的刺激', score: 3 },
      { text: '阻碍享受的障碍', score: 2 },
      { text: '必须消除的负面情绪', score: 1 },
    ],
  },
  {
    id: 'd8_6',
    dimension: 'K14',
    text: '你对未来自己可能产生的新XP持什么态度？',
    options: [
      { text: '充满期待，想不断发现自我', score: 4 },
      { text: '顺其自然', score: 3 },
      { text: '有点担心会变得更奇怪', score: 2 },
      { text: '希望保持现状，不再改变', score: 1 },
    ],
  },
  // Batch 2: Questions 51-100
  {
    id: 'd1_8',
    dimension: 'K1',
    text: '在互动中，如果对方完全不反抗，你会觉得？',
    options: [
      { text: '索然无味，我喜欢博弈感', score: 4 },
      { text: '有点无聊', score: 3 },
      { text: '挺好的，很顺从', score: 2 },
      { text: '非常享受这种绝对掌控感', score: 1 },
    ],
  },
  {
    id: 'd1_9',
    dimension: 'K2',
    text: '你是否幻想过“被当成物品”对待？',
    options: [
      { text: '极度兴奋，喜欢这种物化感', score: 1 },
      { text: '偶尔好奇', score: 2 },
      { text: '不太能接受', score: 3 },
      { text: '完全无法接受', score: 4 },
    ],
  },
  {
    id: 'd2_7',
    dimension: 'K5',
    text: '你认为“出轨”带来的快感更多是因为？',
    options: [
      { text: '新鲜感的刺激', score: 1 },
      { text: '对禁忌的挑战', score: 2 },
      { text: '对伴侣的报复', score: 3 },
      { text: '我不接受出轨', score: 4 },
    ],
  },
  {
    id: 'd3_7',
    dimension: 'K7',
    text: '你对“伪娘/伪豪”（Crossdressing）的接受度是？',
    options: [
      { text: '非常戳我，很迷人', score: 4 },
      { text: '觉得挺有趣的', score: 3 },
      { text: '一般', score: 2 },
      { text: '完全无法接受', score: 1 },
    ],
  },
  {
    id: 'd4_7',
    dimension: 'K18',
    text: '你对“声音”（如喘息、特定语调）的依赖程度是？',
    options: [
      { text: '声控，没有声音就没感觉', score: 4 },
      { text: '非常重要', score: 3 },
      { text: '一般', score: 2 },
      { text: '几乎不关注', score: 1 },
    ],
  },
  {
    id: 'd5_7',
    dimension: 'K12',
    text: '你是否幻想过“被催眠”或“失去意识”的互动？',
    options: [
      { text: '经常幻想，觉得极度刺激', score: 4 },
      { text: '偶尔好奇', score: 3 },
      { text: '有点抵触', score: 2 },
      { text: '完全无法接受', score: 1 },
    ],
  },
  {
    id: 'd6_7',
    dimension: 'K18',
    text: '你认为“性”应该是私密的还是可以分享的？',
    options: [
      { text: '绝对私密', score: 4 },
      { text: '倾向于私密', score: 3 },
      { text: '可以适度分享', score: 2 },
      { text: '完全开放', score: 1 },
    ],
  },
  {
    id: 'd7_7',
    dimension: 'K17',
    text: '你觉得“性幻想”本身有道德高低之分吗？',
    options: [
      { text: '完全没有，幻想是自由的', score: 4 },
      { text: '基本没有', score: 3 },
      { text: '有一些极端的幻想是不道德的', score: 2 },
      { text: '幻想也必须符合道德规范', score: 1 },
    ],
  },
  {
    id: 'd8_7',
    dimension: 'K14',
    text: '你是否曾因为自己的XP而感到与社会脱节？',
    options: [
      { text: '从未有过', score: 4 },
      { text: '很少', score: 3 },
      { text: '偶尔会', score: 2 },
      { text: '经常如此', score: 1 },
    ],
  },
  {
    id: 'd1_10',
    dimension: 'K10',
    text: '你享受那种“被观察”时的羞耻感吗？',
    options: [
      { text: '极度兴奋', score: 1 },
      { text: '挺刺激的', score: 2 },
      { text: '有点尴尬', score: 3 },
      { text: '完全没感觉', score: 4 },
    ],
  },
  {
    id: 'd2_8',
    dimension: 'K4',
    text: '你认为“柏拉图式恋爱”在现实中可行吗？',
    options: [
      { text: '非常可行，精神契合最重要', score: 4 },
      { text: '可以尝试', score: 3 },
      { text: '很难长久', score: 2 },
      { text: '完全不可行', score: 1 },
    ],
  },
  {
    id: 'd3_8',
    dimension: 'K3',
    text: '你对“BDSM”圈子的看法是？',
    options: [
      { text: '非常向往，想深入了解', score: 4 },
      { text: '有点兴趣', score: 3 },
      { text: '不了解，不评价', score: 2 },
      { text: '完全无法接受', score: 1 },
    ],
  },
  {
    id: 'd4_8',
    dimension: 'K9',
    text: '你对“特定材质”（如乳胶、皮革、丝绸）有特殊感觉吗？',
    options: [
      { text: '核心兴奋点', score: 4 },
      { text: '非常有吸引力', score: 3 },
      { text: '一般', score: 2 },
      { text: '没感觉', score: 1 },
    ],
  },
  {
    id: 'd5_8',
    dimension: 'K12',
    text: '你是否幻想过“被囚禁”在某个特定空间？',
    options: [
      { text: '经常幻想，觉得带感', score: 4 },
      { text: '偶尔好奇', score: 3 },
      { text: '感到恐惧', score: 2 },
      { text: '完全无法接受', score: 1 },
    ],
  },
  {
    id: 'd6_8',
    dimension: 'K18',
    text: '你认为“性”在一段关系中的重要性占比是？',
    options: [
      { text: '100%，没有性就没有爱', score: 1 },
      { text: '70%左右', score: 2 },
      { text: '50%左右', score: 3 },
      { text: '30%以下，感情最重要', score: 4 },
    ],
  },
  {
    id: 'd7_8',
    dimension: 'K17',
    text: '你认为“性教育”应该从什么时候开始？',
    options: [
      { text: '越早越好，建立正确认知', score: 4 },
      { text: '青春期开始', score: 3 },
      { text: '成年后再说', score: 2 },
      { text: '不需要专门教育', score: 1 },
    ],
  },
  {
    id: 'd8_8',
    dimension: 'K14',
    text: '你是否愿意为了XP而改变自己的生活方式？',
    options: [
      { text: '愿意，这是我的一部分', score: 4 },
      { text: '看情况', score: 3 },
      { text: '不太愿意', score: 2 },
      { text: '绝对不会', score: 1 },
    ],
  },
  {
    id: 'd1_11',
    dimension: 'K11',
    text: '你享受那种“被蒙住眼睛”时的未知感吗？',
    options: [
      { text: '非常着迷', score: 1 },
      { text: '挺刺激的', score: 2 },
      { text: '有点不安', score: 3 },
      { text: '完全无法接受', score: 4 },
    ],
  },
  {
    id: 'd2_9',
    dimension: 'K5',
    text: '你认为“性”可以作为一种社交手段吗？',
    options: [
      { text: '完全可以', score: 1 },
      { text: '看情况', score: 2 },
      { text: '不太能接受', score: 3 },
      { text: '绝对不行', score: 4 },
    ],
  },
  {
    id: 'd3_9',
    dimension: 'K17',
    text: '你对“年龄差”极大的关系（如父女/母子设定）怎么看？',
    options: [
      { text: '非常戳我', score: 4 },
      { text: '觉得挺带感的', score: 3 },
      { text: '有点不适', score: 2 },
      { text: '完全无法接受', score: 1 },
    ],
  },
  {
    id: 'd4_9',
    dimension: 'K18',
    text: '你对“液体”（如油、水、特定液体）在互动中的使用怎么看？',
    options: [
      { text: '非常喜欢，增加感官刺激', score: 4 },
      { text: '挺有趣的', score: 3 },
      { text: '一般', score: 2 },
      { text: '觉得脏，不喜欢', score: 1 },
    ],
  },
  {
    id: 'd5_9',
    dimension: 'K13',
    text: '你是否幻想过“被非人类物种”寄生或改造？',
    options: [
      { text: '经常幻想，核心XP', score: 4 },
      { text: '偶尔好奇', score: 3 },
      { text: '觉得恶心', score: 2 },
      { text: '完全无法接受', score: 1 },
    ],
  },
  {
    id: 'd6_9',
    dimension: 'K16',
    text: '你认为“性偏好”会随着年龄增长而改变吗？',
    options: [
      { text: '肯定会', score: 1 },
      { text: '可能会', score: 2 },
      { text: '基本不会', score: 3 },
      { text: '绝对不会', score: 4 },
    ],
  },
  {
    id: 'd7_9',
    dimension: 'K15',
    text: '你认为“性”是否应该与“生育”挂钩？',
    options: [
      { text: '绝对必须', score: 1 },
      { text: '最好是', score: 2 },
      { text: '完全没必要', score: 3 },
      { text: '性应该纯粹为了欢愉', score: 4 },
    ],
  },
  {
    id: 'd8_9',
    dimension: 'K14',
    text: '你是否曾尝试通过艺术（如画画、写文）表达自己的XP？',
    options: [
      { text: '经常如此', score: 4 },
      { text: '尝试过', score: 3 },
      { text: '想过但没做', score: 2 },
      { text: '从未想过', score: 1 },
    ],
  },
  {
    id: 'd1_12',
    dimension: 'K1',
    text: '你享受那种“被命令做羞耻的事”的感觉吗？',
    options: [
      { text: '极度兴奋', score: 1 },
      { text: '挺刺激的', score: 2 },
      { text: '有点抵触', score: 3 },
      { text: '完全无法接受', score: 4 },
    ],
  },
  {
    id: 'd2_10',
    dimension: 'K4',
    text: '你认为“性”能否修复一段破裂的感情？',
    options: [
      { text: '完全可以', score: 1 },
      { text: '有一定作用', score: 2 },
      { text: '基本不能', score: 3 },
      { text: '绝对不能', score: 4 },
    ],
  },
  {
    id: 'd3_10',
    dimension: 'K8',
    text: '你对“双性恋/泛性恋”的自我认同程度是？',
    options: [
      { text: '完全认同', score: 4 },
      { text: '基本认同', score: 3 },
      { text: '还在探索', score: 2 },
      { text: '完全不认同', score: 1 },
    ],
  },
  {
    id: 'd4_10',
    dimension: 'K9',
    text: '你对“特定环境”（如浴室、厨房、户外）的执念是？',
    options: [
      { text: '核心兴奋点', score: 4 },
      { text: '非常有吸引力', score: 3 },
      { text: '一般', score: 2 },
      { text: '没感觉', score: 1 },
    ],
  },
  {
    id: 'd5_10',
    dimension: 'K12',
    text: '你是否幻想过“被神明或恶魔”选中的剧情？',
    options: [
      { text: '经常幻想', score: 4 },
      { text: '偶尔好奇', score: 3 },
      { text: '没感觉', score: 2 },
      { text: '觉得中二', score: 1 },
    ],
  },
  {
    id: 'd6_10',
    dimension: 'K18',
    text: '你认为“性”是否应该有固定的频率？',
    options: [
      { text: '必须有', score: 4 },
      { text: '最好有', score: 3 },
      { text: '随缘', score: 2 },
      { text: '完全不需要', score: 1 },
    ],
  },
  {
    id: 'd7_10',
    dimension: 'K17',
    text: '你认为“性”是否应该在阳光下被讨论？',
    options: [
      { text: '完全应该', score: 4 },
      { text: '可以适度', score: 3 },
      { text: '不应该', score: 2 },
      { text: '绝对禁止', score: 1 },
    ],
  },
  {
    id: 'd8_10',
    dimension: 'K14',
    text: '你是否曾因为XP而感到孤独？',
    options: [
      { text: '经常如此', score: 1 },
      { text: '偶尔会', score: 2 },
      { text: '很少', score: 3 },
      { text: '从未有过', score: 4 },
    ],
  },
  {
    id: 'd1_13',
    dimension: 'K2',
    text: '你享受那种“被惩罚”后的快感吗？',
    options: [
      { text: '极度兴奋', score: 1 },
      { text: '挺刺激的', score: 2 },
      { text: '有点痛', score: 3 },
      { text: '完全无法接受', score: 4 },
    ],
  },
  {
    id: 'd2_11',
    dimension: 'K5',
    text: '你认为“性”是否应该有仪式感？',
    options: [
      { text: '必须有', score: 4 },
      { text: '最好有', score: 3 },
      { text: '不需要', score: 2 },
      { text: '完全没必要', score: 1 },
    ],
  },
  {
    id: 'd3_11',
    dimension: 'K6',
    text: '你对“制服诱惑”的抵抗力是？',
    options: [
      { text: '零抵抗力', score: 4 },
      { text: '很低', score: 3 },
      { text: '一般', score: 2 },
      { text: '很高', score: 1 },
    ],
  },
  {
    id: 'd4_11',
    dimension: 'K10',
    text: '你对“特定动作”（如被推倒、被抱起）的执念是？',
    options: [
      { text: '核心兴奋点', score: 4 },
      { text: '非常有吸引力', score: 3 },
      { text: '一般', score: 2 },
      { text: '没感觉', score: 1 },
    ],
  },
  {
    id: 'd5_11',
    dimension: 'K13',
    text: '你是否幻想过“被时间停止”后的世界？',
    options: [
      { text: '经常幻想', score: 4 },
      { text: '偶尔好奇', score: 3 },
      { text: '没感觉', score: 2 },
      { text: '觉得荒谬', score: 1 },
    ],
  },
  {
    id: 'd6_11',
    dimension: 'K16',
    text: '你认为“性”是否应该有明确的边界？',
    options: [
      { text: '必须有', score: 4 },
      { text: '最好有', score: 3 },
      { text: '不需要', score: 2 },
      { text: '完全没必要', score: 1 },
    ],
  },
  {
    id: 'd7_11',
    dimension: 'K15',
    text: '你认为“性”是否应该被视为一种艺术？',
    options: [
      { text: '完全应该', score: 4 },
      { text: '可以这么认为', score: 3 },
      { text: '不应该', score: 2 },
      { text: '绝对不是', score: 1 },
    ],
  },
  {
    id: 'd8_11',
    dimension: 'K14',
    text: '你是否曾因为XP而感到自豪？',
    options: [
      { text: '经常如此', score: 4 },
      { text: '偶尔会', score: 3 },
      { text: '很少', score: 2 },
      { text: '从未有过', score: 1 },
    ],
  },
  // Batch 3: Questions 101-150
  {
    id: 'd1_14',
    dimension: 'K3',
    text: '你享受那种“被对方完全无视”时的卑微感吗？',
    options: [
      { text: '极度兴奋', score: 1 },
      { text: '挺刺激的', score: 2 },
      { text: '有点难受', score: 3 },
      { text: '完全无法接受', score: 4 },
    ],
  },
  {
    id: 'd2_12',
    dimension: 'K4',
    text: '你认为“性”是否应该有排他性？',
    options: [
      { text: '必须有', score: 4 },
      { text: '最好有', score: 3 },
      { text: '不需要', score: 2 },
      { text: '完全没必要', score: 1 },
    ],
  },
  {
    id: 'd3_12',
    dimension: 'K7',
    text: '你对“人外”（Non-human）属性的接受度是？',
    options: [
      { text: '非常戳我', score: 4 },
      { text: '觉得挺萌的', score: 3 },
      { text: '一般', score: 2 },
      { text: '完全无法接受', score: 1 },
    ],
  },
  {
    id: 'd4_12',
    dimension: 'K11',
    text: '你对“特定服装”（如死库水、体操服）的执念是？',
    options: [
      { text: '核心兴奋点', score: 4 },
      { text: '非常有吸引力', score: 3 },
      { text: '一般', score: 2 },
      { text: '没感觉', score: 1 },
    ],
  },
  {
    id: 'd5_12',
    dimension: 'K12',
    text: '你是否幻想过“被外星生物”绑架后的互动？',
    options: [
      { text: '经常幻想', score: 4 },
      { text: '偶尔好奇', score: 3 },
      { text: '没感觉', score: 2 },
      { text: '觉得荒诞', score: 1 },
    ],
  },
  {
    id: 'd6_12',
    dimension: 'K18',
    text: '你认为“性”是否应该有明确的契约？',
    options: [
      { text: '必须有', score: 4 },
      { text: '最好有', score: 3 },
      { text: '不需要', score: 2 },
      { text: '完全没必要', score: 1 },
    ],
  },
  {
    id: 'd7_12',
    dimension: 'K17',
    text: '你认为“性”是否应该被视为一种运动？',
    options: [
      { text: '完全应该', score: 4 },
      { text: '可以这么认为', score: 3 },
      { text: '不应该', score: 2 },
      { text: '绝对不是', score: 1 },
    ],
  },
  {
    id: 'd8_12',
    dimension: 'K14',
    text: '你是否曾因为XP而感到被救赎？',
    options: [
      { text: '经常如此', score: 4 },
      { text: '偶尔会', score: 3 },
      { text: '很少', score: 2 },
      { text: '从未有过', score: 1 },
    ],
  },
  {
    id: 'd1_15',
    dimension: 'K1',
    text: '你享受那种“被对方完全支配”时的安全感吗？',
    options: [
      { text: '极度兴奋', score: 1 },
      { text: '挺刺激的', score: 2 },
      { text: '没感觉', score: 3 },
      { text: '完全无法接受', score: 4 },
    ],
  },
  {
    id: 'd2_13',
    dimension: 'K5',
    text: '你认为“性”是否应该有情感基础？',
    options: [
      { text: '必须有', score: 4 },
      { text: '最好有', score: 3 },
      { text: '不需要', score: 2 },
      { text: '完全没必要', score: 1 },
    ],
  },
  {
    id: 'd3_13',
    dimension: 'K8',
    text: '你对“触手系”的接受度是？',
    options: [
      { text: '非常戳我', score: 4 },
      { text: '觉得挺萌的', score: 3 },
      { text: '一般', score: 2 },
      { text: '完全无法接受', score: 1 },
    ],
  },
  {
    id: 'd4_13',
    dimension: 'K10',
    text: '你对“特定妆容”（如浓妆、战损妆）的执念是？',
    options: [
      { text: '核心兴奋点', score: 4 },
      { text: '非常有吸引力', score: 3 },
      { text: '一般', score: 2 },
      { text: '没感觉', score: 1 },
    ],
  },
  {
    id: 'd5_13',
    dimension: 'K13',
    text: '你是否幻想过“被吸血鬼”初拥后的互动？',
    options: [
      { text: '经常幻想', score: 4 },
      { text: '偶尔好奇', score: 3 },
      { text: '没感觉', score: 2 },
      { text: '觉得幼稚', score: 1 },
    ],
  },
  {
    id: 'd6_13',
    dimension: 'K18',
    text: '你认为“性”是否应该有明确的规则？',
    options: [
      { text: '必须有', score: 4 },
      { text: '最好有', score: 3 },
      { text: '不需要', score: 2 },
      { text: '完全没必要', score: 1 },
    ],
  },
  {
    id: 'd7_13',
    dimension: 'K17',
    text: '你认为“性”是否应该被视为一种交流？',
    options: [
      { text: '完全应该', score: 4 },
      { text: '可以这么认为', score: 3 },
      { text: '不应该', score: 2 },
      { text: '绝对不是', score: 1 },
    ],
  },
  {
    id: 'd8_13',
    dimension: 'K14',
    text: '你是否曾因为XP而感到被理解？',
    options: [
      { text: '经常如此', score: 4 },
      { text: '偶尔会', score: 3 },
      { text: '很少', score: 2 },
      { text: '从未有过', score: 1 },
    ],
  },
  {
    id: 'd1_16',
    dimension: 'K2',
    text: '你享受那种“被对方完全掌控”时的失控感吗？',
    options: [
      { text: '极度兴奋', score: 1 },
      { text: '挺刺激的', score: 2 },
      { text: '没感觉', score: 3 },
      { text: '完全无法接受', score: 4 },
    ],
  },
  {
    id: 'd2_14',
    dimension: 'K4',
    text: '你认为“性”是否应该有责任感？',
    options: [
      { text: '必须有', score: 4 },
      { text: '最好有', score: 3 },
      { text: '不需要', score: 2 },
      { text: '完全没必要', score: 1 },
    ],
  },
  {
    id: 'd3_14',
    dimension: 'K6',
    text: '你对“异种”（Alien）属性的接受度是？',
    options: [
      { text: '非常戳我', score: 4 },
      { text: '觉得挺萌的', score: 3 },
      { text: '一般', score: 2 },
      { text: '完全无法接受', score: 1 },
    ],
  },
  {
    id: 'd4_14',
    dimension: 'K11',
    text: '你对“特定饰品”（如颈圈、手铐）的执念是？',
    options: [
      { text: '核心兴奋点', score: 4 },
      { text: '非常有吸引力', score: 3 },
      { text: '一般', score: 2 },
      { text: '没感觉', score: 1 },
    ],
  },
  {
    id: 'd5_14',
    dimension: 'K12',
    text: '你是否幻想过“被魔法少女”拯救后的互动？',
    options: [
      { text: '经常幻想', score: 4 },
      { text: '偶尔好奇', score: 3 },
      { text: '没感觉', score: 2 },
      { text: '觉得离谱', score: 1 },
    ],
  },
  {
    id: 'd6_14',
    dimension: 'K16',
    text: '你认为“性”是否应该有明确的流程？',
    options: [
      { text: '必须有', score: 4 },
      { text: '最好有', score: 3 },
      { text: '不需要', score: 2 },
      { text: '完全没必要', score: 1 },
    ],
  },
  {
    id: 'd7_14',
    dimension: 'K15',
    text: '你认为“性”是否应该被视为一种解脱？',
    options: [
      { text: '完全应该', score: 4 },
      { text: '可以这么认为', score: 3 },
      { text: '不应该', score: 2 },
      { text: '绝对不是', score: 1 },
    ],
  },
  {
    id: 'd8_14',
    dimension: 'K14',
    text: '你是否曾因为XP而感到被治愈？',
    options: [
      { text: '经常如此', score: 4 },
      { text: '偶尔会', score: 3 },
      { text: '很少', score: 2 },
      { text: '从未有过', score: 1 },
    ],
  },
  {
    id: 'd1_17',
    dimension: 'K3',
    text: '你享受那种“被对方完全压制”时的窒息感吗？',
    options: [
      { text: '极度兴奋', score: 1 },
      { text: '挺刺激的', score: 2 },
      { text: '没感觉', score: 3 },
      { text: '完全无法接受', score: 4 },
    ],
  },
  {
    id: 'd2_15',
    dimension: 'K5',
    text: '你认为“性”是否应该有承诺？',
    options: [
      { text: '必须有', score: 4 },
      { text: '最好有', score: 3 },
      { text: '不需要', score: 2 },
      { text: '完全没必要', score: 1 },
    ],
  },
  {
    id: 'd3_15',
    dimension: 'K7',
    text: '你对“机娘”（Robot girl）属性的接受度是？',
    options: [
      { text: '非常戳我', score: 4 },
      { text: '觉得挺萌的', score: 3 },
      { text: '一般', score: 2 },
      { text: '完全无法接受', score: 1 },
    ],
  },
  {
    id: 'd4_15',
    dimension: 'K9',
    text: '你对“特定道具”（如小玩具、特定器材）的执念是？',
    options: [
      { text: '核心兴奋点', score: 4 },
      { text: '非常有吸引力', score: 3 },
      { text: '一般', score: 2 },
      { text: '没感觉', score: 1 },
    ],
  },
  {
    id: 'd5_15',
    dimension: 'K13',
    text: '你是否幻想过“被超级英雄”保护后的互动？',
    options: [
      { text: '经常幻想', score: 4 },
      { text: '偶尔好奇', score: 3 },
      { text: '没感觉', score: 2 },
      { text: '觉得中二', score: 1 },
    ],
  },
  {
    id: 'd6_15',
    dimension: 'K18',
    text: '你认为“性”是否应该有明确的反馈？',
    options: [
      { text: '必须有', score: 4 },
      { text: '最好有', score: 3 },
      { text: '不需要', score: 2 },
      { text: '完全没必要', score: 1 },
    ],
  },
  {
    id: 'd7_15',
    dimension: 'K17',
    text: '你认为“性”是否应该被视为一种探索？',
    options: [
      { text: '完全应该', score: 4 },
      { text: '可以这么认为', score: 3 },
      { text: '不应该', score: 2 },
      { text: '绝对不是', score: 1 },
    ],
  },
  {
    id: 'd8_15',
    dimension: 'K14',
    text: '你是否曾因为XP而感到被释放？',
    options: [
      { text: '经常如此', score: 4 },
      { text: '偶尔会', score: 3 },
      { text: '很少', score: 2 },
      { text: '从未有过', score: 1 },
    ],
  },
  {
    id: 'd1_18',
    dimension: 'K1',
    text: '你享受那种“被对方完全忽视”时的空虚感吗？',
    options: [
      { text: '极度兴奋', score: 1 },
      { text: '挺刺激的', score: 2 },
      { text: '没感觉', score: 3 },
      { text: '完全无法接受', score: 4 },
    ],
  },
  {
    id: 'd2_16',
    dimension: 'K4',
    text: '你认为“性”是否应该有深度？',
    options: [
      { text: '必须有', score: 4 },
      { text: '最好有', score: 3 },
      { text: '不需要', score: 2 },
      { text: '完全没必要', score: 1 },
    ],
  },
  {
    id: 'd3_16',
    dimension: 'K8',
    text: '你对“幽灵”（Ghost）属性的接受度是？',
    options: [
      { text: '非常戳我', score: 4 },
      { text: '觉得挺萌的', score: 3 },
      { text: '一般', score: 2 },
      { text: '完全无法接受', score: 1 },
    ],
  },
  {
    id: 'd4_16',
    dimension: 'K10',
    text: '你对“特定光线”（如昏暗、霓虹）的执念是？',
    options: [
      { text: '核心兴奋点', score: 4 },
      { text: '非常有吸引力', score: 3 },
      { text: '一般', score: 2 },
      { text: '没感觉', score: 1 },
    ],
  },
  {
    id: 'd5_16',
    dimension: 'K12',
    text: '你是否幻想过“被人工智能”接管后的互动？',
    options: [
      { text: '经常幻想', score: 4 },
      { text: '偶尔好奇', score: 3 },
      { text: '没感觉', score: 2 },
      { text: '觉得科幻', score: 1 },
    ],
  },
  {
    id: 'd6_16',
    dimension: 'K16',
    text: '你认为“性”是否应该有明确的终点？',
    options: [
      { text: '必须有', score: 4 },
      { text: '最好有', score: 3 },
      { text: '不需要', score: 2 },
      { text: '完全没必要', score: 1 },
    ],
  },
  {
    id: 'd7_16',
    dimension: 'K15',
    text: '你认为“性”是否应该被视为一种挑战？',
    options: [
      { text: '完全应该', score: 4 },
      { text: '可以这么认为', score: 3 },
      { text: '不应该', score: 2 },
      { text: '绝对不是', score: 1 },
    ],
  },
  {
    id: 'd8_16',
    dimension: 'K14',
    text: '你是否曾因为XP而感到被赋能？',
    options: [
      { text: '经常如此', score: 4 },
      { text: '偶尔会', score: 3 },
      { text: '很少', score: 2 },
      { text: '从未有过', score: 1 },
    ],
  },
  {
    id: 'd1_19',
    dimension: 'K2',
    text: '你享受那种“被对方完全支配”时的归属感吗？',
    options: [
      { text: '极度兴奋', score: 1 },
      { text: '挺刺激的', score: 2 },
      { text: '没感觉', score: 3 },
      { text: '完全无法接受', score: 4 },
    ],
  },
  {
    id: 'd2_17',
    dimension: 'K5',
    text: '你认为“性”是否应该有广度？',
    options: [
      { text: '必须有', score: 4 },
      { text: '最好有', score: 3 },
      { text: '不需要', score: 2 },
      { text: '完全没必要', score: 1 },
    ],
  },
  {
    id: 'd3_17',
    dimension: 'K6',
    text: '你对“神话生物”（如人鱼、天使）属性的接受度是？',
    options: [
      { text: '非常戳我', score: 4 },
      { text: '觉得挺萌的', score: 3 },
      { text: '一般', score: 2 },
      { text: '完全无法接受', score: 1 },
    ],
  },
  {
    id: 'd4_17',
    dimension: 'K11',
    text: '你对“特定声音”（如耳语、低沉嗓音）的执念是？',
    options: [
      { text: '核心兴奋点', score: 4 },
      { text: '非常有吸引力', score: 3 },
      { text: '一般', score: 2 },
      { text: '没感觉', score: 1 },
    ],
  },
  {
    id: 'd5_17',
    dimension: 'K13',
    text: '你是否幻想过“被平行时空的自己”互动的剧情？',
    options: [
      { text: '经常幻想', score: 4 },
      { text: '偶尔好奇', score: 3 },
      { text: '没感觉', score: 2 },
      { text: '觉得诡异', score: 1 },
    ],
  },
  {
    id: 'd6_17',
    dimension: 'K18',
    text: '你认为“性”是否应该有明确的节奏？',
    options: [
      { text: '必须有', score: 4 },
      { text: '最好有', score: 3 },
      { text: '不需要', score: 2 },
      { text: '完全没必要', score: 1 },
    ],
  },
  {
    id: 'd7_17',
    dimension: 'K17',
    text: '你认为“性”是否应该被视为一种礼物？',
    options: [
      { text: '完全应该', score: 4 },
      { text: '可以这么认为', score: 3 },
      { text: '不应该', score: 2 },
      { text: '绝对不是', score: 1 },
    ],
  },
  {
    id: 'd8_17',
    dimension: 'K14',
    text: '你是否曾因为XP而感到被肯定？',
    options: [
      { text: '经常如此', score: 4 },
      { text: '偶尔会', score: 3 },
      { text: '很少', score: 2 },
      { text: '从未有过', score: 1 },
    ],
  },
];

export const IDENTITY_TAGS = [
  { name: '顶级掌控者', description: '你天生具备领袖气质，在亲密关系中是绝对的舵手。你享受制定规则并看着对方在你的引导下沉沦的过程，这种掌控感是你快感的核心来源。', condition: (scores: any) => scores.K1 >= 3.5 },
  { name: '深渊臣服者', description: '你渴望彻底的交出自我。在被支配与引导的过程中，你找到了一种灵魂深处的安宁。这种对权力的让渡是你探索自我边界的独特方式。', condition: (scores: any) => scores.K2 >= 3.5 },
  { name: '4i星际玩家', description: '你对身份的错位与权力的逆转有着敏锐的嗅觉。传统的性别角色无法束缚你，你更倾向于在非典型的关系结构中寻找情感的深度。', condition: (scores: any) => scores.K3 >= 3.2 },
  { name: '纯爱战神', description: '你是情感世界的理想主义守护者。对你而言，性是爱的升华，身心的绝对唯一与忠诚是你构建亲密关系最坚实的基石。', condition: (scores: any) => scores.K4 >= 3.5 },
  { name: '牛头人酋长', description: '你对禁忌与背德的张力有着极强的共鸣。在占有权的得失博弈中，你体验到一种极具冲击力的心理快感，这是你对人性幽暗面的独特探索。', condition: (scores: any) => scores.K5 >= 3.5 },
  { name: '彩虹旗手', description: '你对同性之间的情感与身体吸引保持着高度的诚实。这种纯粹的共鸣与探索欲，让你在同性关系中能触及到更深层次的自我。', condition: (scores: any) => scores.K6 >= 3.2 },
  { name: '性别游民', description: '你游走在性别的边缘，被模糊的界限所吸引。这种对传统定义的跨越，展现了你对审美与自我认知的深度追求。', condition: (scores: any) => scores.K7 >= 3.2 },
  { name: '派对狂热者', description: '你被复杂的人际互动与社交场域所唤起。在多人的能量场中，你更容易释放自我，体验到一种集体性的、狂欢式的愉悦。', condition: (scores: any) => scores.K8 >= 3.2 },
  { name: '顶级足控', description: '你对身体的局部细节有着近乎偏执的迷恋。这种特定的视觉与触觉焦点，是你通往感官天堂的必经之路。', condition: (scores: any) => scores.K9 >= 3.5 },
  { name: '闪光灯焦点', description: '你享受被注视与展示的瞬间。这种混合着羞耻与自豪的体验，让你在众人的目光中获得了某种神圣的赋能。', condition: (scores: any) => scores.K10 >= 3.2 },
  { name: '深渊观察者', description: '你是一个冷静而深邃的观察者。通过对他人秘密的窥视，你获得了一种掌控全局的上帝视角，这种心理上的优越感是你快感的源泉。', condition: (scores: any) => scores.K11 >= 3.2 },
  { name: '禁忌导演', description: '你对违抗与强迫带来的张力情有独钟。在挣扎与占有的剧本中，你体验到一种原始而纯粹的生命能量爆发。', condition: (scores: any) => scores.K12 >= 3.5 },
  { name: '千面伶人', description: '你拥有极强的共情力与想象力。通过身份的不断切换，你在不同的角色中体验到了生命的无限可能。', condition: (scores: any) => scores.K13 >= 3.2 },
  { name: '痛觉信徒', description: '你对痛觉有着超凡的转化能力。在痛与快的边缘，你触碰到了意识的最深处，体验到一种极致的清醒。', condition: (scores: any) => scores.K14 >= 3.2 },
  { name: '尊严猎人', description: '你对言语或行为上的贬低有着独特的心理转化力。这种羞耻感是你通往深度情感连接与自我释放的捷径。', condition: (scores: any) => scores.K15 >= 3.2 },
  { name: '心防攻破者', description: '你享受攻心为上的快感。通过攻陷对方的心理防线，你获得了一种确认自我价值与力量的巅峰体验。', condition: (scores: any) => scores.K16 >= 3.2 },
  { name: '道德游侠', description: '你是一个规则的挑战者。对常规与禁令的违抗是你快感的核心来源，你渴望在禁区中寻找真实的自我。', condition: (scores: any) => scores.K17 >= 3.2 },
  { name: '氛围艺术家', description: '你对环境、氛围与前戏有着极致的追求。你认为性是一场感官的交响乐，每一个细节都值得被精心雕琢。', condition: (scores: any) => scores.K18 >= 3.2 },
  { name: 'XP宇宙百科', description: '你的偏好极其广泛且深邃，几乎涵盖了人类欲望的所有光谱。你是一个真正的探索者，对未知的领域永远保持着旺盛的好奇心。', condition: (scores: any) => Object.values(scores).filter((v: any) => v >= 3.0).length >= 8 },
];
