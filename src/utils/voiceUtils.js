/**
 * 语音合成工具类
 * 
 * Edge TTS使用方法（供后端参考）：
 * 1. 安装：pip install edge-tts
 * 2. 基本用法：edge-tts --text "你好" --voice zh-CN-YunxiNeural --output output.mp3
 * 
 * 推荐的中文语音列表：
 * - zh-CN-YunxiNeural（男声，自信）
 * - zh-CN-XiaoxiaoNeural（女声，温柔）
 * - zh-CN-YunjianNeural（男声，磁性）
 */

/**
 * 播放AI消息的语音
 * @param {string} text - 要播放的文本内容
 * @description 调用后端TTS接口播放AI语音，目前用console.log模拟，实际使用时替换为真实API调用
 */
export function playAiMessage(text) {
  // 模拟调用后端TTS接口
  console.log('播放AI语音:', text);
  
  // 实际使用时，这里应该调用后端API
  // 例如：
  // axios.post('/api/tts', { text, voice: 'zh-CN-YunxiNeural' })
  //   .then(response => {
  //     // 播放返回的音频
  //     const audio = new Audio(response.data.audioUrl);
  //     audio.play();
  //   })
  //   .catch(error => {
  //     console.error('TTS API调用失败:', error);
  //   });
}

/**
 * 停止语音播放
 * @description 停止当前正在播放的语音
 */
export function stopAiMessage() {
  // 模拟停止语音播放
  console.log('停止AI语音播放');
  
  // 实际使用时，这里应该停止音频播放
  // 例如：
  // if (currentAudio) {
  //   currentAudio.pause();
  //   currentAudio = null;
  // }
}
