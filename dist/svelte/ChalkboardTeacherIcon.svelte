<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/chalkboard-teacher.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
