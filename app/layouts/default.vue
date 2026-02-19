<script setup lang="ts">
import type { NavigationMenuItem } from '@nuxt/ui'

const route = useRoute()

const items = computed<NavigationMenuItem[]>(() => [
    {
        label: 'Articles',
        to: '/articles',
        active: route.path.startsWith('/articles')
    },
    {
        label: 'Projects',
        to: '/projects',
        active: route.path.startsWith('/projects')
    },
    {
        label: 'Changelogs',
        to: '/changelogs',
        active: route.path.startsWith('/changelogs')
    },
])
</script>

<template>
    <div>
        <UBanner icon="i-lucide-construction" title="Webiste is under construction. Updates are publihed every week." />
        <UHeader title="Mizat" to="/" :toggle="false">
            <template #right>
                <UNavigationMenu :items="items" />
            </template>
        </UHeader>
        <slot />
    </div>
</template>
