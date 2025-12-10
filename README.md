# TCM Constitution Analyzer / 中医体质辨识应用

Version: 1.0.1

An interactive web application helping users identify their Traditional Chinese Medicine (TCM) body constitution type (e.g., Yang Deficiency, Phlegm-Dampness) through a standardized questionnaire. It visualizes the results and provides personalized, AI-driven health advice using Gemini.

这是一个交互式 Web 应用程序，帮助用户通过标准化问卷识别自己的中医体质（如阳虚、痰湿等）。它能够可视化测评结果，并利用 Gemini AI 提供个性化的健康建议。

## Features / 功能特性

*   **Standardized Assessment**: Based on the *Classification and Determination of TCM Constitution (ZYYXH/T157-2009)* standard.
    *   **标准化测评**: 基于《中医体质分类与判定》标准 (ZYYXH/T157-2009) 权威问卷。
*   **Clarified Questions**: Includes simplified explanations for medical terms (e.g., "Qi deficiency") to help users answer accurately.
    *   **通俗解释**: 对专业术语（如“气短”、“乏力”）提供通俗易懂的解释，辅助用户准确作答。
*   **Visual Reports**: Radar charts displaying the balance of 9 different constitution types.
    *   **可视化报告**: 使用雷达图直观展示 9 种体质的分布情况。
*   **AI-Powered Advice**: Integrates with Google Gemini API to generate personalized dietary, lifestyle, and acupressure recommendations based on your unique constitution mix.
    *   **AI 智能建议**: 集成 Google Gemini API，根据您的体质组合生成个性化的饮食、起居及穴位保健建议。
*   **Mobile First**: Fully responsive design optimized for mobile phones and tablets.
    *   **移动端适配**: 针对手机和平板进行深度优化的响应式设计。
*   **Bilingual**: English and Chinese support.
    *   **双语支持**: 中英文一键切换。

## Tech Stack / 技术栈

*   **Frontend**: React 19, TypeScript
*   **Styling**: Tailwind CSS (Utility-first CSS)
*   **Charts**: Recharts (Radar Chart)
*   **AI Service**: Google GenAI SDK (Gemini 2.5 Flash)
*   **Icons**: Lucide React

## Project Structure / 项目结构

*   `App.tsx`: Main application controller and layout. (主应用逻辑)
*   `components/Quiz.tsx`: Interactive questionnaire with progress bar. (问卷组件)
*   `components/ResultChart.tsx`: Radar chart visualization. (雷达图组件)
*   `services/geminiService.ts`: Integration with Google Gemini API. (AI 服务)
*   `constants.ts`: Question data, translations, and configuration. (常量与数据)

## ⚠️ SECURITY WARNING / 安全警告

**IMPORTANT:** This application uses the Google Gemini API.
**重要提示：** 本应用使用 Google Gemini API。

*   **DO NOT commit your API Key to GitHub.**
    *   **切勿将您的 API Key 提交到 GitHub。**
*   **DO NOT hardcode your API Key in the source code.**
    *   **切勿将 API Key 直接写死在代码中。**

The application is configured to read the API Key from environment variables (`process.env.API_KEY`).
应用已配置为从环境变量中读取 Key (`process.env.API_KEY`)。

## Deployment / 部署指南

### Local Development / 本地开发
1.  Clone the repository.
2.  Install dependencies.
3.  Set your API Key in your environment variables (e.g., `.env` file, but ensure `.env` is in `.gitignore`).
    *   请在环境变量中设置您的 API Key（例如使用 `.env` 文件，但请确保 `.env` 已加入 `.gitignore`）。
4.  Run the application.

### Option 1: Vercel / Netlify (Recommended)
1.  Fork this repository.
2.  Import the project into Vercel or Netlify.
3.  **Securely** set the Environment Variable `API_KEY` in the hosting dashboard.
4.  Deploy.

### Option 2: GitHub Pages
Since this is a client-side React app, you can deploy to GitHub Pages. However, **you must handle the API Key security carefully**. If you need to let others use it, consider adding a "Settings" page where users can input their own API Key, rather than bundling your key with the app.

## Disclaimer / 免责声明

This application is for educational and informational purposes only based on TCM theories. It is not a substitute for professional medical diagnosis or treatment.

本应用仅基于中医理论提供健康资讯，仅供参考，不作为医疗诊断或治疗依据。如有身体不适，请咨询专业医师。

## License

MIT License