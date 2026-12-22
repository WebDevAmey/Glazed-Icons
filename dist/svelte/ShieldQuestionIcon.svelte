<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/shield-question.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
