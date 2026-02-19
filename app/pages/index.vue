<template>
    <div>
        <UContainer>
            <ProseH3>Hi, I am mizat learning full stack web development to build amazing tool and projects that
                people love to use. I am passionate about ui/ux, data and building SAAS apps.
            </ProseH3>
            <ProseH3>Projects</ProseH3>
            <div class="grid grid-cols-1 gap-4">
                <UPageGrid>
                    <ProjectC v-for="project in projects" :key="project.id" :project_name="project.name"
                        :project_description="project.description" :project_status="project.status" />
                </UPageGrid>
            </div>
        </UContainer>
    </div>
</template>
<script setup>

const projects = [{
    id: 1,
    name: "Country DB",
    description: "Building a website that contains the statistical data about every country in the world in very organized and intuative way.",
    status: "Ongoing"
},
]
</script>
<style></style>