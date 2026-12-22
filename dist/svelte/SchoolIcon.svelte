<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/school.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
