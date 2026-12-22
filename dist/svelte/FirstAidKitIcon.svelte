<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/first-aid-kit.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
