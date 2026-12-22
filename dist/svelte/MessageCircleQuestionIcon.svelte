<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/message-circle-question.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
