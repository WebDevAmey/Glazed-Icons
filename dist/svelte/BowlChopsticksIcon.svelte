<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/bowl-chopsticks.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
