<template>
    <!-- This is Project Card Component that is being displayed on home page. -->
    <div>
        <UPageCard :title="props.project_name" :description="props.project_description"
            icon="i-fluent-emoji-flat-world-map" highlight highlight-color="primary" spotlight
            spotlight-color="primary">
            <template #footer>
                <UBadge>{{ props.project_status }}</UBadge>
            </template>
        </UPageCard>

    </div>
</template>

<script setup>
const props = defineProps({
    project_name: String,
    project_description: String,
    project_status: String
})
</script>
<style></style>