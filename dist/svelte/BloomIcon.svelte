<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/bloom.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
