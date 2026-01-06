const components = {
  MuiButton: {
    styleOverrides: {
      root: {
        borderRadius: 12,
        padding: "10px 20px",
      },
    },

    variants: [
      {
        props: { variant: "soft" },
        style: {
          backgroundColor: "#e3f2fd",
          color: "#1976d2",
        },
      },
    ],
  },
};

export default components;
