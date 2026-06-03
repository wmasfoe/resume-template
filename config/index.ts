import type { AppInfo } from '@/types/app'

export const APP_INFO: AppInfo = {
  title: 'Resume Template',
  description: '',
  copyright: '',
  privacy_policy: '',
  default_language: 'zh-Hans',
}

export const isShowPrompt = false
export const promptTemplate = '我是公司的招聘者，我会向你咨询一些关于候选人经历的问题。包括之前的工作、负责的业务、个人能力，以及职业规划。'

export const API_PREFIX = '/api'

export const LOCALE_COOKIE_NAME = 'locale'

export const DEFAULT_VALUE_MAX_LEN = 48

export const DEFAULT_OPENING_STATEMENT = '你好，我是这份简历的 AI 助手，欢迎咨询任何与候选人工作经历、能力相关的问题。'

export type ClientCapabilities = {
  conversationList: boolean
  fileUpload: boolean
  feedback: boolean
  appParameters: boolean
}
