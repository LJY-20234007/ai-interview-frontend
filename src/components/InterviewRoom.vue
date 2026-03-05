<template>
  <div class="interview-room">
    <h1 class="title">AI模拟面试 - {{ getPositionName() }}</h1>
    
    <div class="position-info">
      <h2>当前面试岗位：{{ getPositionName() }}</h2>
    </div>
    
    <div class="chat-container">
      <div class="message-list">
        <div 
          v-for="(message, index) in messages" 
          :key="index"
          :class="['message', message.type]"
        >
          <div class="message-content">
            {{ message.text }}
          </div>
        </div>
      </div>
      
      <div class="input-area">
        <input 
          type="text" 
          v-model="userInput" 
          placeholder="输入你的回答..."
          @keyup.enter="sendMessage"
        />
        <button class="send-button" @click="sendMessage">发送</button>
        <button 
          class="mic-button" 
          :class="{ recording: isRecording }"
          @click="toggleRecording"
        >
          {{ isRecording ? '停止录音' : '语音输入' }}
        </button>
      </div>
    </div>
    
    <button class="back-button" @click="$emit('go-home')">返回选择岗位</button>
  </div>
</template>

<script>
import { playAiMessage } from '../utils/voiceUtils'

export default {
  name: 'InterviewRoom',
  props: {
    position: {
      type: String,
      required: true
    }
  },
  data() {
    return {
      messages: [
        {
          type: 'ai',
          text: `你好！欢迎参加${this.getPositionName()}的模拟面试。我是你的AI面试官，接下来我们将开始面试。`
        }
      ],
      userInput: '',
      isRecording: false
    }
  },
  mounted() {
    // 模拟AI首次发言
    setTimeout(() => {
      this.simulateAiResponse()
    }, 1000)
  },
  methods: {
    getPositionName() {
      const positionMap = {
        'java': 'Java后端开发',
        'web': 'Web前端开发'
      }
      return positionMap[this.position] || '未知岗位'
    },
    sendMessage() {
      if (this.userInput.trim() === '') return
      
      // 添加用户消息
      this.messages.push({
        type: 'user',
        text: this.userInput
      })
      
      // 清空输入框
      this.userInput = ''
      
      // 模拟AI回复
      this.simulateAiResponse()
    },
    simulateAiResponse() {
      // 随机延迟1-2秒
      const delay = Math.random() * 1000 + 1000
      
      setTimeout(() => {
        // 模拟不同岗位的问题
        let aiMessage = ''
        if (this.position === 'java') {
          const javaQuestions = [
            '请解释什么是Java中的多线程？',
            '你了解Java中的垃圾回收机制吗？',
            '请描述Spring框架的核心功能。',
            '什么是Java中的反射机制？'
          ]
          aiMessage = javaQuestions[Math.floor(Math.random() * javaQuestions.length)]
        } else if (this.position === 'web') {
          const webQuestions = [
            '请解释什么是前端框架中的虚拟DOM？',
            '你了解JavaScript中的闭包吗？',
            '请描述CSS盒模型。',
            '什么是RESTful API？'
          ]
          aiMessage = webQuestions[Math.floor(Math.random() * webQuestions.length)]
        } else {
          aiMessage = '请介绍一下你自己。'
        }
        
        // 添加AI消息
        this.messages.push({
          type: 'ai',
          text: aiMessage
        })
        
        // 模拟播放AI语音
        playAiMessage(aiMessage)
      }, delay)
    },
    toggleRecording() {
      if (this.isRecording) {
        // 停止录音，添加模拟语音输入内容
        this.messages.push({
          type: 'user',
          text: '（这是模拟的语音输入内容）'
        })
        
        // 模拟AI回复
        this.simulateAiResponse()
      }
      
      // 切换录音状态
      this.isRecording = !this.isRecording
    }
  }
}
</script>

<style scoped>
.interview-room {
  min-height: 100vh;
  background-color: #f5f5f5;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  padding: 20px;
  font-family: Arial, sans-serif;
}

.title {
  font-size: 2.5rem;
  color: #333;
  margin: 20px 0 30px;
  text-align: center;
}

.position-info {
  background-color: white;
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 30px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  text-align: center;
}

.position-info h2 {
  font-size: 1.5rem;
  color: #333;
  margin: 0;
}

.chat-container {
  width: 100%;
  max-width: 800px;
  background-color: white;
  border-radius: 12px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  margin-bottom: 30px;
  overflow: hidden;
}

.message-list {
  height: 500px;
  overflow-y: auto;
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.message {
  max-width: 70%;
  padding: 12px 16px;
  border-radius: 18px;
  line-height: 1.4;
}

.message.ai {
  align-self: flex-start;
  background-color: #f0f0f0;
  border-bottom-left-radius: 4px;
}

.message.user {
  align-self: flex-end;
  background-color: #9c27b0;
  color: white;
  border-bottom-right-radius: 4px;
}

.input-area {
  display: flex;
  padding: 15px;
  border-top: 1px solid #e0e0e0;
  gap: 10px;
  align-items: center;
}

.input-area input {
  flex: 1;
  padding: 12px;
  border: 1px solid #e0e0e0;
  border-radius: 24px;
  font-size: 1rem;
  outline: none;
  transition: all 0.3s ease;
}

.input-area input:focus {
  border-color: #9c27b0;
  box-shadow: 0 0 0 2px rgba(156, 39, 176, 0.1);
}

.send-button {
  background-color: #9c27b0;
  color: white;
  border: none;
  border-radius: 50%;
  width: 40px;
  height: 40px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
}

.send-button:hover {
  background-color: #7b1fa2;
  transform: scale(1.05);
}

.mic-button {
  background-color: #f0f0f0;
  color: #333;
  border: 1px solid #e0e0e0;
  border-radius: 20px;
  padding: 8px 16px;
  font-size: 0.9rem;
  cursor: pointer;
  transition: all 0.3s ease;
}

.mic-button.recording {
  background-color: #f44336;
  color: white;
  border-color: #f44336;
}

.mic-button:hover {
  background-color: #e0e0e0;
}

.mic-button.recording:hover {
  background-color: #d32f2f;
}

.back-button {
  background-color: #9c27b0;
  color: white;
  border: none;
  border-radius: 8px;
  padding: 12px 24px;
  font-size: 1.1rem;
  cursor: pointer;
  transition: all 0.3s ease;
  margin-bottom: 20px;
}

.back-button:hover {
  background-color: #7b1fa2;
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(156, 39, 176, 0.3);
}

/* 响应式设计 */
@media (max-width: 768px) {
  .title {
    font-size: 2rem;
  }
  
  .position-info {
    padding: 15px;
  }
  
  .position-info h2 {
    font-size: 1.3rem;
  }
  
  .chat-container {
    max-width: 100%;
  }
  
  .message-list {
    height: 400px;
  }
  
  .message {
    max-width: 80%;
  }
  
  .back-button {
    padding: 10px 20px;
    font-size: 1rem;
  }
}

@media (max-width: 480px) {
  .title {
    font-size: 1.8rem;
  }
  
  .position-info {
    padding: 12px;
  }
  
  .position-info h2 {
    font-size: 1.1rem;
  }
  
  .message-list {
    height: 350px;
    padding: 15px;
  }
  
  .input-area {
    padding: 10px;
    gap: 8px;
  }
  
  .input-area input {
    padding: 10px;
  }
  
  .send-button {
    width: 36px;
    height: 36px;
  }
  
  .mic-button {
    padding: 6px 12px;
    font-size: 0.8rem;
  }
}
</style>