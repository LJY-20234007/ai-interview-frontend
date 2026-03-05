/**
 * 面试风格模板
 * 定义不同岗位的面试风格和常用问题
 */

// 不同岗位的面试风格配置
const interviewStyles = {
  java: {
    style: '严谨、注重原理',
    commonQuestions: [
      '请解释JVM内存模型',
      'Spring Boot自动配置原理',
      'Java多线程的实现方式',
      '数据库索引的工作原理',
      '分布式系统的CAP理论'
    ],
    responses: [
      '你提到的问题涉及到Java的核心原理，我想深入了解一下你的理解...',
      '这个问题很好，它涉及到Java后端开发的核心概念...',
      '你的回答基本正确，但我想听听你对底层原理的理解...',
      '这个问题考察的是对Java基础的掌握程度，你可以详细说明一下...',
      '很好，你对这个概念有一定的理解，那么你在实际项目中是如何应用的呢？'
    ]
  },
  web: {
    style: '活跃、关注实践',
    commonQuestions: [
      '讲一下浏览器渲染过程',
      'Vue和React的区别',
      '前端性能优化的方法',
      'RESTful API设计原则',
      '前端安全常见问题及解决方案'
    ],
    responses: [
      '这个问题很实际，在前端开发中经常会遇到...',
      '你的回答思路很清晰，那么在实际项目中你是如何应用的呢？',
      '很好，你对前端技术有一定的了解，我想听听你对最新趋势的看法...',
      '这个问题涉及到前端开发的核心概念，你可以详细说明一下...',
      '不错，你提到了关键知识点，那么你有没有遇到过相关的性能问题？'
    ]
  }
};

/**
 * 根据岗位获取面试回复
 * @param {string} role - 岗位类型，如'java'或'web'
 * @param {string} userMessage - 用户的回答内容
 * @returns {string} - 模拟的AI回复内容
 * @description 目前返回示例文本，实际项目中可接入大模型API
 */
export function getPromptByRole(role, userMessage) {
  // 检查岗位是否存在
  if (!interviewStyles[role]) {
    return '抱歉，我不太了解这个岗位的面试风格。';
  }
  
  const style = interviewStyles[role];
  
  // 随机选择一个回复模板
  const randomIndex = Math.floor(Math.random() * style.responses.length);
  const responseTemplate = style.responses[randomIndex];
  
  // 模拟AI回复
  return `[${style.style}风格] ${responseTemplate} 你刚才说："${userMessage}"`;
}

/**
 * 获取岗位的常用问题列表
 * @param {string} role - 岗位类型，如'java'或'web'
 * @returns {Array} - 常用问题列表
 */
export function getCommonQuestions(role) {
  if (interviewStyles[role]) {
    return interviewStyles[role].commonQuestions;
  }
  return [];
}

/**
 * 获取岗位的面试风格描述
 * @param {string} role - 岗位类型，如'java'或'web'
 * @returns {string} - 面试风格描述
 */
export function getInterviewStyle(role) {
  if (interviewStyles[role]) {
    return interviewStyles[role].style;
  }
  return '未知风格';
}
