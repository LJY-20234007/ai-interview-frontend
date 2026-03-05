<template>
  <div v-if="currentView === 'HomePage'" class="home-page">
    <h1 class="title">AI模拟面试官</h1>
    
    <div class="position-selection">
      <div 
        v-for="position in positions" 
        :key="position.id"
        class="position-card"
        :class="{ active: selectedPosition === position.id }"
        @click="selectPosition(position.id)"
      >
        <h2 class="position-title">{{ position.name }}</h2>
      </div>
    </div>
    
    <p class="instruction">选择岗位后开始模拟面试</p>
  </div>
  <InterviewRoom v-else-if="currentView === 'InterviewRoom'" :position="selectedPosition" @go-home="navigateTo('HomePage')" />
</template>

<script>
import InterviewRoom from '../components/InterviewRoom.vue'

export default {
  name: 'HomePage',
  components: {
    InterviewRoom
  },
  data() {
    return {
      currentView: 'HomePage',
      selectedPosition: null,
      positions: [
        { id: 'java', name: 'Java后端开发' },
        { id: 'web', name: 'Web前端开发' }
      ]
    }
  },
  methods: {
    navigateTo(viewName) {
      this.currentView = viewName
    },
    selectPosition(positionId) {
      this.selectedPosition = positionId
      this.navigateTo('InterviewRoom')
    }
  }
}
</script>

<style scoped>
.home-page {
  min-height: 100vh;
  background-color: #f5f5f5;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 20px;
  font-family: Arial, sans-serif;
}

.title {
  font-size: 2.5rem;
  color: #333;
  margin-bottom: 40px;
  text-align: center;
}

.position-selection {
  display: flex;
  gap: 30px;
  margin-bottom: 40px;
  flex-wrap: wrap;
  justify-content: center;
}

.position-card {
  background-color: white;
  border-radius: 12px;
  padding: 30px;
  width: 280px;
  text-align: center;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}

.position-card:hover {
  transform: translateY(-5px) scale(1.02);
  box-shadow: 0 6px 12px rgba(0, 0, 0, 0.15);
}

.position-card.active {
  border: 2px solid #9c27b0;
  box-shadow: 0 0 0 3px rgba(156, 39, 176, 0.1);
}

.position-title {
  font-size: 1.5rem;
  color: #333;
  margin: 0;
}

.instruction {
  font-size: 1.1rem;
  color: #666;
  text-align: center;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .title {
    font-size: 2rem;
  }
  
  .position-card {
    width: 240px;
    padding: 20px;
  }
  
  .position-title {
    font-size: 1.3rem;
  }
  
  .instruction {
    font-size: 1rem;
  }
}

@media (max-width: 480px) {
  .title {
    font-size: 1.8rem;
  }
  
  .position-selection {
    gap: 20px;
  }
  
  .position-card {
    width: 200px;
    padding: 15px;
  }
  
  .position-title {
    font-size: 1.1rem;
  }
}
</style>
  