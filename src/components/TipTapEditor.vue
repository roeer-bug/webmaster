<template>
  <div class="tiptap-editor">
    <div v-if="editor" class="menu-bar">
      <button
        @click="editor.chain().focus().toggleBold().run()"
        :class="{ 'is-active': editor.isActive('bold') }"
      >
        <strong>B</strong>
      </button>
      <button
        @click="editor.chain().focus().toggleItalic().run()"
        :class="{ 'is-active': editor.isActive('italic') }"
      >
        <em>I</em>
      </button>
      <!-- 更多按钮 -->
    </div>

    <editor-content :editor="editor" class="editor-content" />
  </div>
</template>

<script setup lang="ts">
import { useEditor, EditorContent } from '@tiptap/vue-3'
import StarterKit from '@tiptap/starter-kit'
import { onMounted, onBeforeUnmount, watch } from 'vue'

const props = defineProps<{
  modelValue: string
}>()

const emit = defineEmits(['update:modelValue'])

const editor = useEditor({
  content: props.modelValue,
  extensions: [StarterKit],
  onUpdate: () => {
    emit('update:modelValue', editor.value?.getHTML() || '')
  },
})

watch(
  () => props.modelValue,
  (value) => {
    if (value !== editor.value?.getHTML()) {
      editor.value?.commands.setContent(value, undefined)
    }
  },
)

onBeforeUnmount(() => {
  editor.value?.destroy()
})
</script>

<style>
.tiptap-editor {
  border: 1px solid #ddd;
  border-radius: 4px;
  padding: 10px;
}

.menu-bar {
  margin-bottom: 10px;
}

.menu-bar button {
  background: #f5f5f5;
  border: none;
  padding: 5px 10px;
  margin-right: 5px;
  cursor: pointer;
}

.menu-bar button.is-active {
  background: #ddd;
}

.editor-content {
  min-height: 200px;
  padding: 10px;
  border: 1px solid #eee;
}
</style>
