<script lang="ts">
import { defineComponent, type PropType } from 'vue'
import PathCurve from './PathCurve.vue'
import PathNode from './PathNode.vue'
import type { Lesson, LessonStatus, Topic } from '@/types/learning'
import { CURVE_AXIS, curvePoint } from '@/utils/curves'

const NODE_SPACING = 116

interface PlacedLesson {
  lesson: Lesson
  status: LessonStatus
  labelSide: 'left' | 'right'
  style: Record<string, string>
}

export default defineComponent({
  name: 'LearningPath',
  components: { PathCurve, PathNode },
  props: {
    topic: { type: Object as PropType<Topic>, required: true },
  },
  emits: {
    open: (lesson: Lesson) => !!lesson,
  },
  computed: {
    height(): number {
      return this.topic.lessons.length * NODE_SPACING
    },
    progress(): number {
      return Math.min(1, this.positionOf(this.topic.completedLessons))
    },
    placedLessons(): PlacedLesson[] {
      return this.topic.lessons.map((lesson, index) => {
        const { x, y } = curvePoint(this.topic.curve, this.positionOf(index), this.height)
        return {
          lesson,
          status: this.statusOf(index),
          labelSide: x > CURVE_AXIS ? 'left' : 'right',
          style: { left: `${x}%`, top: `${y}px` },
        }
      })
    },
  },
  methods: {
    positionOf(index: number): number {
      return (index + 0.5) / this.topic.lessons.length
    },
    statusOf(index: number): LessonStatus {
      if (index < this.topic.completedLessons) return 'done'
      return index === this.topic.completedLessons ? 'current' : 'open'
    },
  },
})
</script>

<template>
  <div class="relative" :style="{ height: `${height}px` }">
    <PathCurve :shape="topic.curve" :height="height" :progress="progress" />
    <ol>
      <li v-for="(item, index) in placedLessons" :key="item.lesson.id">
        <PathNode
          :title="item.lesson.title"
          :number="index + 1"
          :status="item.status"
          :label-side="item.labelSide"
          :style="item.style"
          @open="$emit('open', item.lesson)"
        />
      </li>
    </ol>
  </div>
</template>
