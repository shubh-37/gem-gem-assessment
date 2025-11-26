export default function () {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        attributes: [
          {
            code: 'stone-type',
            type: 'select',
            options: ['Diamond', 'Saphire', 'Ruby', 'Pearl'],
            label: 'Stone Type',
            required: true
          },
          {
            code: 'quantity',
            type: 'number',
            label: 'Quantity',
            required: true
          },
          {
            code: 'shape',
            type: 'text',
            label: 'Shape',
            required: true
          },
          {
            code: 'carat',
            type: 'number',
            label: 'Carat',
            required: true
          },
        ],
      });
    }, 800);
  });
}
