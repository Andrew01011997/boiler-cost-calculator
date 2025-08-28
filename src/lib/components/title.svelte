<script lang="ts">
    interface Props {
        text: string;
        className?: string;
    }
    
    let { text, className }: Props = $props();
</script>

<h1 class="text-4xl font-bold {className}">{text}</h1>