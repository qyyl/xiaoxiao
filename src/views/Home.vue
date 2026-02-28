<template>
  <div class="home">
    <el-container>
      <el-header>
        <h1>Vue 3 + Vite + Pinia + Vue Router 4 + Element Plus</h1>
      </el-header>
      <el-main>
        <el-card>
          <template #header>
            <div class="card-header">
              <span>项目信息</span>
            </div>
          </template>
          <div class="card-content">
            <p>这是一个基于 Vue 3 的项目框架，包含以下技术栈：</p>
            <el-list>
              <el-list-item>
                <el-tag type="primary">Vue 3</el-tag>
                <span style="margin-left: 10px;">前端框架</span>
              </el-list-item>
              <el-list-item>
                <el-tag type="success">Vite</el-tag>
                <span style="margin-left: 10px;">构建工具</span>
              </el-list-item>
              <el-list-item>
                <el-tag type="warning">Pinia</el-tag>
                <span style="margin-left: 10px;">状态管理</span>
              </el-list-item>
              <el-list-item>
                <el-tag type="danger">Vue Router 4</el-tag>
                <span style="margin-left: 10px;">路由管理</span>
              </el-list-item>
              <el-list-item>
                <el-tag type="info">Element Plus</el-tag>
                <span style="margin-left: 10px;">UI 库</span>
              </el-list-item>
              <el-list-item>
                <el-tag type="purple">vite-plugin-pages</el-tag>
                <span style="margin-left: 10px;">自动化路由</span>
              </el-list-item>
            </el-list>
            <div style="margin-top: 20px;">
              <el-button type="primary" @click="goAbout">前往关于页面</el-button>
            </div>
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

const goAbout = () => {
  router.push('/about')
}
</script>

<style scoped>
.home {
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