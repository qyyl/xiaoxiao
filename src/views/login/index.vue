<template>
  <div class="login-container">
    <div class="login-bg" :style="{ backgroundImage: `url(${bgUrl})` }"></div>
    <div class="login-wrapper">
      <div class="logo" v-if="logoUrl">
        <img :src="logoUrl" alt="Logo" style="max-height: 80px; max-width: 200px;" />
      </div>
      
      <div class="login-box">
        <template v-if="!forget">
          <h2 class="login-title">{{ t('head.login') }}</h2>
          <el-form :model="loginForm" :rules="loginRules" ref="loginFormRef" class="login-form">
            <el-form-item prop="account">
              <el-input v-model="loginForm.account" :placeholder="t('enterAccount')" prefix-icon="UserFilled" />
            </el-form-item>
            <el-form-item prop="password">
              <el-input v-model="loginForm.password" type="password" :placeholder="t('enterPassword')" prefix-icon="Lock" show-password />
            </el-form-item>
            <el-form-item>
              <div class="login-form-footer">
                <el-checkbox v-model="remember" @change="handleRememberChange">{{ t('rememberPassword') }}</el-checkbox>
                <el-link type="primary" @click="handleForgetPassword">{{ t('forgetPassword') }}</el-link>
              </div>
            </el-form-item>
            <el-form-item>
              <el-button type="primary" class="login-btn" :loading="loading" @click="handleLogin" :disabled="loading">
                {{ loading ? t('loggingIn') : t('head.login') }}
              </el-button>
            </el-form-item>
            <el-form-item class="login-agreement">
              <span>{{ t('loginAgree') }}</span>
              <el-link type="primary" @click="handleUserAgreement">{{ t('userAgreement') }}</el-link>
            </el-form-item>
          </el-form>
        </template>
        
        <template v-else>
          <h2 class="login-title">{{ t('forgetPassword') }}</h2>
          <el-form :model="resetForm" :rules="resetRules" ref="resetFormRef" class="login-form">
            <el-form-item prop="phone">
              <el-input v-model="resetForm.phone" :placeholder="t('enterPhone')" prefix-icon="Phone" />
            </el-form-item>
            <el-form-item prop="password">
              <el-input v-model="resetForm.password" type="password" :placeholder="t('enterNewPassword')" prefix-icon="Lock" show-password />
            </el-form-item>
            <el-form-item prop="verificationCode">
              <el-input v-model="resetForm.verificationCode" :placeholder="t('enterVerificationCode')" prefix-icon="Message">
                <template #append>
                  <el-button type="text" :disabled="countdown > 0" @click="handleSendCode">
                    {{ countdown > 0 ? `${countdown}${t('secondsLater')}` : t('getVerificationCode') }}
                  </el-button>
                </template>
              </el-input>
            </el-form-item>
            <el-form-item>
              <div class="login-form-footer">
                <el-link type="primary" @click="handleBackToLogin">{{ t('backToLogin') }}</el-link>
              </div>
            </el-form-item>
            <el-form-item>
              <el-button type="primary" class="login-btn" :loading="loading" @click="handleResetPassword" :disabled="loading">
                {{ loading ? t('resetting') : t('resetPassword') }}
              </el-button>
            </el-form-item>
          </el-form>
        </template>
        
        <div class="login-footer">
          <el-button type="text" @click="handleAddStar">
            <el-icon><Star /></el-icon> {{ t('addToFavorites') }}
          </el-button>
          <el-button type="text" @click="handleAddDesktop">
            <el-icon><Monitor /></el-icon> {{ t('addtoDesktop') }}
          </el-button>
        </div>
      </div>
      
      <div class="login-cs">
        <div>
          <div class="login-cs-title">{{ t('entranceTest') }}</div>
          <div class="login-cs-desc">{{ t('entranceTestDesc') }}</div>
        </div>
        <el-button type="primary" @click="handleToExamination">{{ t('participateNow') }}</el-button>
      </div>
    </div>
    
    <!-- 收藏提示弹窗 -->
    <el-dialog v-model="showCollectDialog" :title="t('addToFavorites')" width="500px">
      <p>{{ t('addToFavoritesDesc') }}</p>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="showCollectDialog = false">{{ t('confirm') }}</el-button>
        </span>
      </template>
    </el-dialog>
    
    <!-- 桌面快捷方式提示弹窗 -->
    <el-dialog v-model="showShortcutDialog" :title="t('addtoDesktop')" width="650px">
      <div v-if="shortcutType === 0" class="shortcut-guide">
        <p>1. {{ t('clickBrowserMore') }}</p>
        <p>2. {{ t('selectMoreTools') }}</p>
        <p>3. {{ t('checkCreateShortcut') }}</p>
      </div>
      <div v-else-if="shortcutType === 1" class="shortcut-guide">
        <p>1. {{ t('clickShareButton') }}</p>
        <p>2. {{ t('selectAddToHome') }}</p>
        <p>3. {{ t('clickAddButton') }}</p>
      </div>
      <div v-else-if="shortcutType === 2" class="shortcut-guide">
        <p>1. {{ t('resizeSafariWindow') }}</p>
        <p>2. {{ t('dragUrlToDesktop') }}</p>
      </div>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="showShortcutDialog = false">{{ t('confirm') }}</el-button>
        </span>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted, computed } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { Star, Monitor, UserFilled, Lock, Phone, Message } from '@element-plus/icons-vue'
import { api } from '@/utils/api'
import { getCookie, setCookie, removeCookie } from '@/utils/cache'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

const router = useRouter()

// 响应式数据
const forget = ref(false)
const loading = ref(false)
const remember = ref(false)
const countdown = ref(0)
const showCollectDialog = ref(false)
const showShortcutDialog = ref(false)
const shortcutType = ref(0)
const logoUrl = ref('')
const bgUrl = ref('')

// 登录表单
const loginForm = reactive({
  account: '',
  password: ''
})

// 重置密码表单
const resetForm = reactive({
  phone: '',
  password: '',
  verificationCode: ''
})

// 表单验证规则
const loginRules = {
  account: [
    { required: true, message: '请输入账号或手机号', trigger: 'blur' }
  ],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' }
  ]
}

const resetRules = {
  phone: [
    { required: true, message: '请输入手机号', trigger: 'blur' },
    { pattern: /^1[3-9]\d{9}$/, message: '请输入正确的手机号', trigger: 'blur' }
  ],
  password: [
    { required: true, message: '请输入新密码', trigger: 'blur' }
  ],
  verificationCode: [
    { required: true, message: '请输入验证码', trigger: 'blur' }
  ]
}

// 表单引用
const loginFormRef = ref(null)
const resetFormRef = ref(null)

// 生命周期
onMounted(() => {
  // 自动填充记住的密码
  const savedUsername = getCookie('username_admin')
  const savedPassword = getCookie('password_admin')
  
  if (savedUsername && savedPassword) {
    loginForm.account = savedUsername
    loginForm.password = savedPassword
    remember.value = true
  } else {
    const username = localStorage.getItem('current_account')
    if (username) {
      loginForm.account = username
    }
  }
  
  // 检测浏览器类型，设置快捷方式提示类型
  detectBrowser()
  
  // 获取背景图和logo
  getBgpicLogo()
  
  // 监听回车键登录
  window.addEventListener('keyup', handleKeyup)
})

// 检测浏览器类型
const detectBrowser = () => {
  const userAgent = navigator.userAgent
  const isiPad = userAgent.match(/(iPad)/) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
  
  if (isiPad && userAgent.includes('Safari')) {
    shortcutType.value = 1
  } else if (!isiPad && userAgent.includes('Safari')) {
    shortcutType.value = 2
  } else {
    shortcutType.value = 0
  }
}

// 获取背景图和logo
const getBgpicLogo = () => {
  const host = window.location.host
  const domainalias = host.split('.')[0]
  
  // 模拟数据
  logoUrl.value = ''
  bgUrl.value = ''
  console.log('获取背景图和logo:', domainalias)
}

// 处理登录
const handleLogin = () => {
  loginFormRef.value.validate((valid) => {
    if (!valid) return
    if (loading.value) return
    
    const host = window.location.host
    const domainalias = host.split('.')[0]
    
    loading.value = true
    
    // 模拟登录成功
    setTimeout(() => {
      const res = {
        domainalias,
        account: {
          id: 1,
          username: loginForm.account,
          name: '测试用户',
          role: 5,
          token: 'test-token',
          vip: 0,
          money: 0,
          admin: false,
          bgpic: '',
          logo: ''
        },
        orgCustom: {},
        roleUsing: 5,
        lastOperationDate: new Date().toISOString(),
        versionUpdate: {},
        orgSections: [],
        sysQLibOpened: false,
        openClassin: false,
        webXiaov: 'test'
      }
      
      // 保存登录信息
      saveLoginInfo(res)
      
      // 记住密码
      if (remember.value) {
        setCookie('username_admin', loginForm.account, 10)
        setCookie('password_admin', loginForm.password, 10)
        localStorage.removeItem('current_account')
      } else {
        localStorage.setItem('current_account', loginForm.account)
        removeCookie('username_admin')
        removeCookie('password_admin')
      }
      
      // 跳转到对应角色的页面
      redirectToRolePage(res.account.role, res.webXiaov)
      
      loading.value = false
    }, 1000)
  })
}

// 处理忘记密码
const handleForgetPassword = () => {
  forget.value = true
  // 重置表单
  if (loginFormRef.value) {
    loginFormRef.value.resetFields()
  }
}

// 处理返回登录
const handleBackToLogin = () => {
  forget.value = false
  // 重置表单
  if (resetFormRef.value) {
    resetFormRef.value.resetFields()
  }
  // 清除倒计时
  clearCountdown()
}

// 处理发送验证码
const handleSendCode = () => {
  if (countdown.value > 0) return
  
  resetFormRef.value.validateField(['phone', 'password'], (errorMsg) => {
    if (errorMsg) return
    
    const host = window.location.host
    const domainalias = host.split('.')[0]
    
    // 模拟验证码发送成功
    ElMessage.success('验证码发送成功')
    startCountdown()
  })
}

// 开始倒计时
const startCountdown = () => {
  countdown.value = 60
  const timer = setInterval(() => {
    if (countdown.value <= 0) {
      clearInterval(timer)
      return
    }
    countdown.value--
  }, 1000)
}

// 清除倒计时
const clearCountdown = () => {
  countdown.value = 0
}

// 处理重置密码
const handleResetPassword = () => {
  resetFormRef.value.validate((valid) => {
    if (!valid) return
    if (loading.value) return
    
    const host = window.location.host
    const domainalias = host.split('.')[0]
    
    loading.value = true
    
    // 模拟密码重置成功
    setTimeout(() => {
      ElMessage.success('密码重置成功，请使用新密码登录')
      
      // 切换到登录界面并自动填充
      forget.value = false
      loginForm.account = resetForm.phone
      loginForm.password = resetForm.password
      
      // 清除倒计时
      clearCountdown()
      
      // 自动登录
      setTimeout(() => {
        handleLogin()
      }, 1000)
      
      loading.value = false
    }, 1000)
  })
}

// 处理记住密码
const handleRememberChange = (checked) => {
  if (!checked) {
    removeCookie('username_admin')
    removeCookie('password_admin')
  }
}

// 处理用户协议
const handleUserAgreement = () => {
  window.open('/org/agreement_user.html?xiaov=' + new Date().getTime(), '_blank')
}

// 处理添加收藏
const handleAddStar = () => {
  showCollectDialog.value = true
}

// 处理添加到桌面
const handleAddDesktop = () => {
  showShortcutDialog.value = true
}

// 处理入学模考
const handleToExamination = () => {
  removeCookie('roleUsing')
  localStorage.removeItem('account')
  window.open('/org/entrance_examination.html', '_blank')
}

// 处理键盘事件
const handleKeyup = (e) => {
  if (e.code === 'Enter') {
    if (forget.value) {
      handleResetPassword()
    } else {
      handleLogin()
    }
  }
}

// 保存登录信息
const saveLoginInfo = (res) => {
  // 保存账号信息
  localStorage.setItem('domainalias', res.domainalias)
  localStorage.setItem('account', JSON.stringify(res.account))
  localStorage.setItem('orgCustom', JSON.stringify(res.orgCustom))
  localStorage.setItem('roleUsing', res.roleUsing)
  localStorage.setItem('lastOperationDate', res.lastOperationDate)
  localStorage.setItem('versionUpdate', JSON.stringify(res.versionUpdate))
  localStorage.setItem('orgSections', JSON.stringify(res.orgSections))
  localStorage.setItem('sysQLibOpened', res.sysQLibOpened ? 1 : 0)
  localStorage.setItem('openClassin', res.openClassin ? 1 : 0)
  
  // 保存cookie
  setCookie('token', res.account.token)
  setCookie('userId', res.account.id)
  setCookie('roleUsing', res.account.role)
  setCookie('vipStudent', res.account.vip)
  setCookie('money', res.account.money)
  
  if (res.account.role === 2 || res.account.role === 7) {
    setCookie('bgpic', res.account.bgpic)
    setCookie('logo', res.account.logo)
  }
  
  if (res.account.admin) {
    setCookie('loginUsername', '管理员')
  } else {
    setCookie('loginUsername', res.account.name)
  }
  
  if (res.rolePrios) {
    setCookie('rolePrios', JSON.stringify(res.rolePrios))
  }
  
  // 清除不必要的本地存储
  localStorage.removeItem('stu-tableActiveIndex')
  localStorage.removeItem('stu-tableActiveIndex-scroll-top')
}

// 根据角色跳转页面
const redirectToRolePage = (role, webXiaov) => {
  const xiaov = webXiaov ? webXiaov + '15' : Date.now()
  
  switch (role) {
    case 2:
    case 7:
    case 11:
      window.location.href = `/org/school.html?xiaov=${xiaov}`
      break
    case 3:
    case 4:
      window.location.href = `/org/teacher.html?xiaov=${xiaov}`
      break
    case 5:
      window.location.href = `/org/student.html?xiaov=${xiaov}`
      break
    case 6:
    case 8:
    case 9:
      window.location.href = `/org/salesman.html?xiaov=${xiaov}`
      break
    case 10:
      window.location.href = `/org/marketing.html?xiaov=${xiaov}`
      break
    default:
      ElMessage.error('未知角色')
  }
}
</script>

<style scoped>
.login-container {
  width: 100vw;
  height: 100vh;
  position: relative;
  overflow: hidden;
}

.login-bg {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-size: cover;
  background-position: center;
  z-index: -1;
}

.login-wrapper {
  position: absolute;
  top: 50%;
  right: 15%;
  transform: translateY(-50%);
  display: flex;
  flex-direction: column;
  align-items: flex-end;
}

.logo {
  margin-bottom: 30px;
}

.login-box {
  width: 446px;
  background: #ffffff;
  border-radius: 8px;
  padding: 40px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.login-title {
  font-size: 24px;
  font-weight: 600;
  margin-bottom: 30px;
  text-align: center;
  color: #303133;
}

.login-form {
  width: 100%;
}

.form-item {
  margin-bottom: 20px;
}

.login-form-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.forget-password {
  color: var(--primary-1);
  cursor: pointer;
  font-size: 14px;
}

.back-login {
  color: var(--primary-1);
  cursor: pointer;
  font-size: 14px;
}

.login-btn {
  width: 100%;
  height: 40px;
  font-size: 16px;
}

.login-agreement {
  text-align: center;
  margin-top: 20px;
  font-size: 14px;
  color: #606266;
}

.user-agreement {
  color: var(--primary-1);
  cursor: pointer;
  margin-left: 5px;
}

.login-footer {
  display: flex;
  justify-content: space-between;
  margin-top: 20px;
  padding-top: 20px;
  border-top: 1px solid #ebeef5;
}

.footer-item {
  display: flex;
  align-items: center;
  cursor: pointer;
  color: #606266;
  font-size: 14px;
}

.footer-icon {
  margin-right: 5px;
  font-size: 16px;
}

.login-cs {
  width: 446px;
  background: #ffffff;
  border-radius: 8px;
  padding: 20px;
  margin-top: 16px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.login-cs-title {
  font-weight: 500;
  color: #303133;
  margin-bottom: 8px;
}

.login-cs-desc {
  font-size: 14px;
  color: #606266;
}

/* 弹窗样式 */
.dialog-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}

.dialog {
  background: #ffffff;
  border-radius: 8px;
  width: 500px;
  max-width: 90%;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.shortcut-dialog {
  width: 650px;
}

.dialog-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px;
  border-bottom: 1px solid #ebeef5;
}

.dialog-header h3 {
  margin: 0;
  font-size: 16px;
  font-weight: 600;
  color: #303133;
}

.dialog-close {
  background: none;
  border: none;
  font-size: 20px;
  cursor: pointer;
  color: #909399;
}

.dialog-body {
  padding: 20px;
}

.dialog-footer {
  padding: 20px;
  border-top: 1px solid #ebeef5;
  display: flex;
  justify-content: flex-end;
}

.shortcut-guide {
  font-size: 16px;
  line-height: 1.5;
}

.shortcut-guide p {
  margin-bottom: 10px;
}

@media screen and (max-width: 768px) {
  .login-wrapper {
    right: 5%;
    left: 5%;
    align-items: center;
  }
  
  .login-box,
  .login-cs {
    width: 100%;
    max-width: 400px;
  }
  
  .shortcut-dialog {
    width: 90%;
  }
}
</style>