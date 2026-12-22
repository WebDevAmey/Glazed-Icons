<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/cloud-question.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
