<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/gymnastics.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
