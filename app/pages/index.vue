<template>
  <div class="bg-gray-50 min-h-screen flex items-center justify-center p-4">
    <Head>
      <Title>文法檢查精靈</Title>
      <Link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
    </Head>
    <div class="w-full max-w-2xl bg-white rounded-xl shadow-lg overflow-hidden font-sans">
      <!-- Header -->
      <header class="bg-indigo-600 p-6 text-white">
        <h1 class="text-2xl font-bold flex items-center gap-2">
          <span>✨</span> 文法檢查精靈
        </h1>
        <p class="text-indigo-100 mt-2 text-sm">使用 Gemini AI 快速修正您的語法錯誤</p>
      </header>

      <!-- Main Content -->
      <main class="p-6 space-y-6">

        <!-- Step 1: API Key & Model Selection -->
        <div class="space-y-4 p-4 bg-indigo-50 rounded-lg border border-indigo-100">
          <div class="grid gap-4 md:grid-cols-2">
            <!-- API Key Input -->
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Google AI Studio API Key</label>
              <input type="password" v-model="apiKey" @change="fetchModels" placeholder="輸入您的 API Key..."
                class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors">
            </div>

            <!-- Model Selection -->
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">選擇模型</label>
              <select v-model="selectedModel" :disabled="!models.length"
                class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors disabled:bg-gray-100 disabled:text-gray-400">
                <option value="" disabled>{{ models.length ? '請選擇模型' : '請先輸入 API Key' }}</option>
                <option v-for="model in models" :key="model.name" :value="model.name">
                  {{ model.displayName }} ({{ model.name.split('/').pop() }})
                </option>
              </select>
            </div>
          </div>
          <p v-if="apiError" class="text-red-500 text-xs mt-1">{{ apiError }}</p>
        </div>

        <!-- Step 2: Input Sentence -->
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">請輸入您想要檢查的句子：</label>
          <textarea v-model="inputText" rows="4"
            class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors resize-none"
            placeholder="例如：He go to school yesterday."></textarea>
        </div>

        <!-- Action Button -->
        <div class="flex justify-end">
          <button @click="checkGrammar" :disabled="!isValidToSubmit"
            class="px-6 py-2 bg-indigo-600 text-white font-medium rounded-lg hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center gap-2">
            <span v-if="isLoading">處理中...</span>
            <span v-else>檢查語法 ✨</span>
          </button>
        </div>

        <!-- Step 3: Result Display -->
        <div class="mt-6 animate-fade-in">
          <h3 class="text-sm font-medium text-gray-700 mb-2">檢查意見：</h3>
          <div
            class="bg-gray-50 border border-gray-200 rounded-lg p-4 prose prose-indigo max-w-none text-gray-800 min-h-[100px]">
            <pre v-if="checkResult" class="whitespace-pre-wrap font-sans text-sm">{{ checkResult }}</pre>
            <p v-else class="text-gray-400 text-sm italic">檢查結果將顯示於此...</p>
          </div>
        </div>

      </main>
    </div>
  </div>
</template>

<script setup>
const apiKey = ref('');
const models = ref([]);
const selectedModel = ref('');
const inputText = ref('');
const checkResult = ref('');
const isLoading = ref(false);
const apiError = ref('');

const isValidToSubmit = computed(() => {
  return apiKey.value && selectedModel.value && inputText.value.trim() && !isLoading.value;
});

const fetchModels = async () => {
  if (!apiKey.value) {
    models.value = [];
    return;
  }

  try {
    apiError.value = '';
    // Calls the server route instead of Google directly
    const data = await $fetch('/api/models', {
      params: { apiKey: apiKey.value }
    });
    
    // Server returns the filtered list directly
    models.value = data;

    // Auto-select first available model if none selected
    if (models.value.length > 0 && !selectedModel.value) {
      selectedModel.value = models.value[0].name;
    }

  } catch (e) {
    console.error(e);
    apiError.value = e.message || '無法取得模型列表';
    models.value = [];
  }
};

const checkGrammar = async () => {
  if (!isValidToSubmit.value) return;

  isLoading.value = true;
  checkResult.value = '';

  try {
    const data = await $fetch('/api/check', {
      method: 'POST',
      body: {
        apiKey: apiKey.value,
        model: selectedModel.value,
        text: inputText.value
      }
    });

    checkResult.value = data.result;

  } catch (e) {
    console.error(e);
    checkResult.value = `發生錯誤: ${e.message}`;
  } finally {
    isLoading.value = false;
  }
};
</script>

<style>
body {
  font-family: 'Inter', sans-serif;
}
</style>
