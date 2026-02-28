<template>
  <div class="about">
    <el-container>
      <el-header>
        <h1>关于页面</h1>
      </el-header>
      <el-main>
        <el-card>
          <template #header>
            <div class="card-header">
              <span>关于我们</span>
            </div>
          </template>
          <div class="card-content">
            <p>这是一个使用自动化路由管理的 Vue 3 项目。</p>
            <p>路由配置由 vite-plugin-pages 自动生成。</p>
            <el-button type="primary" @click="goHome">返回首页</el-button>
          </div>
        </el-card>
      </el-main>
      <el-footer>
        <p>© 2026 Vue 3 Project</p>
      </el-footer>
    </el-container>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()

const goHome = () => {
  router.push('/')
}
</script>

<style scoped>
.about {
  width: 100%;
  height: 100vh;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.card-content {
  padding: 20px;
}
</style>